#!/usr/bin/env python3
"""build.py: write "Watch it work" frames into a guide page.

Usage:
  python3 tools/guide-steps/build.py tools/guide-steps/sql-joins.json          # write
  python3 tools/guide-steps/build.py tools/guide-steps/sql-joins.json --check  # fail if the page is stale

How it works
  The spec names a guide and, per step, which code box to animate, the grids to
  show and the frames (caption, highlights, chip). Every grid comes from running
  SQL in a fresh SQLite database, so no number in a frame is typed by hand.
  "sql": "@code" means "run the step's own code box". The builder also checks
  that this result matches the table printed under the code box on the page.

  Tokens in "cap" and "chip":
    {rows:NAME}        data rows in grid NAME
    {cell:NAME:R:C}    the value in grid NAME at row R, column C (1-based, row 1 = header)
  "fx" lists pieces of the code to light up; each must appear in the code.

  The frames land in the page as
    <script type="application/json" data-guide-steps="STEP-ID">...</script>
  right after the code box, and the page loads ../../assets/guide-steps.js once.
  The frame format is described at the top of assets/guide-steps.js.
"""
import html
import json
import re
import sqlite3
import sys
from pathlib import Path

PLAYER_VERSION = "1.0.0"
ROOT = Path(__file__).resolve().parents[2]
TOKEN = re.compile(r"\{(rows|cell):([A-Za-z0-9_-]+)(?::(\d+):(\d+))?\}")


class BuildError(Exception):
    pass


def fmt(v):
    if v is None:
        return None
    if isinstance(v, float):
        return repr(v)
    return str(v)


def run_grid(setup, sql):
    db = sqlite3.connect(":memory:")
    db.executescript(setup)
    cur = db.execute(sql)
    head = [d[0] for d in cur.description]
    rows = cur.fetchall()
    db.close()
    num = [c + 1 for c in range(len(head))
           if rows and all(isinstance(r[c], (int, float)) or r[c] is None for r in rows)
           and any(r[c] is not None for r in rows)]
    return [head] + [[fmt(v) for v in r] for r in rows], num


def step_span(page, step_id):
    m = re.search(r'<details class="card step[^"]*" id="%s">' % re.escape(step_id), page)
    if not m:
        raise BuildError(f"step id '{step_id}' not found")
    end = page.find("</details>", m.end())
    return m.start(), end


def page_table_after(page, pos):
    """Text of the first table after pos, as rows of cell strings."""
    m = re.compile(r"<table>(.*?)</table>", re.S).search(page, pos)
    if not m:
        return None
    rows = []
    for tr in re.findall(r"<tr>(.*?)</tr>", m.group(1), re.S):
        cells = re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", tr, re.S)
        rows.append([html.unescape(re.sub(r"<[^>]+>", "", c)).strip() for c in cells])
    return rows


def fill(text, grids, where):
    def sub(m):
        kind, name, r, c = m.groups()
        if name not in grids:
            raise BuildError(f"{where}: unknown grid '{name}'")
        g = grids[name]["grid"]
        if kind == "rows":
            return str(len(g) - 1)
        r, c = int(r), int(c)
        if not (1 <= r <= len(g) and 1 <= c <= len(g[0])):
            raise BuildError(f"{where}: cell {r},{c} is outside grid '{name}'")
        v = g[r - 1][c - 1]
        return "NULL" if v is None else v
    return TOKEN.sub(sub, text)


def check_hl(h, grids, where):
    g = grids.get(h.get("t"), {}).get("grid")
    if g is None:
        raise BuildError(f"{where}: highlight names unknown grid '{h.get('t')}'")
    nr, nc = len(g), len(g[0])
    for r in h.get("rows", []):
        if not 2 <= r <= nr:
            raise BuildError(f"{where}: row {r} is outside grid '{h['t']}' (rows 2-{nr})")
    for c in h.get("cols", []):
        if not 1 <= c <= nc:
            raise BuildError(f"{where}: column {c} is outside grid '{h['t']}'")
    if "rg" in h:
        rg = h["rg"]
        if not (1 <= rg["r1"] <= rg["r2"] <= nr and 1 <= rg["c1"] <= rg["c2"] <= nc):
            raise BuildError(f"{where}: range {rg} is outside grid '{h['t']}'")
    if h.get("cls") not in ("wr", "wh", "wm", "wa"):
        raise BuildError(f"{where}: class must be wr, wh, wm or wa")


def build_step(page, setup, step_id, spec):
    start, end = step_span(page, step_id)
    boxes = list(re.compile(r'<div class="codebox">.*?<pre><code>(.*?)</code></pre></div>', re.S).finditer(page, start, end))
    k = spec.get("codebox", 0)
    if k >= len(boxes):
        raise BuildError(f"{step_id}: code box {k} not found (step has {len(boxes)})")
    box = boxes[k]
    code = html.unescape(box.group(1))

    grids = {}
    for name, g in spec["grids"].items():
        grid, num = run_grid(setup, code if g["sql"] == "@code" else g["sql"])
        grids[name] = {"label": g.get("label", name), "grid": grid, "num": num}
        if g.get("coords"):
            grids[name]["coords"] = True
        if g["sql"] == "@code":
            shown = page_table_after(page, box.end())
            want = [[("NULL" if v is None else v) for v in row] for row in grid]
            if shown is not None and [r[:len(want[0])] for r in shown[:len(want)]] != want:
                raise BuildError(f"{step_id}: SQLite result {want} does not match the page table {shown}")

    steps = []
    for i, fr in enumerate(spec["frames"], 1):
        where = f"{step_id} frame {i}"
        out = {"cap": fill(fr["cap"], grids, where)}
        spans = []
        for piece in fr.get("fx", []):
            at = code.find(piece)
            if at < 0:
                raise BuildError(f"{where}: '{piece}' is not in the code")
            spans.append([at, at + len(piece)])
        if spans:
            out["fx"] = spans
        for key in ("show", "upto"):
            if key in fr:
                out[key] = fr[key]
        for name, n in fr.get("upto", {}).items():
            if name not in grids or not 0 <= n <= len(grids[name]["grid"]) - 1:
                raise BuildError(f"{where}: upto {name}={n} is out of range")
        for h in fr.get("hl", []):
            check_hl(h, grids, where)
        if fr.get("hl"):
            out["hl"] = fr["hl"]
        if "chip" in fr:
            out["chip"] = fill(fr["chip"], grids, where)
        if fr.get("final"):
            out["final"] = True
        steps.append(out)

    data = {"v": 1, "title": spec.get("title", step_id), "f": code, "grids": grids, "steps": steps}
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return box.end(), f'<script type="application/json" data-guide-steps="{step_id}">{blob}</script>'


def build(spec_path, check=False):
    spec = json.loads(Path(spec_path).read_text(encoding="utf-8"))
    page_path = ROOT / "guides" / spec["guide"] / "index.html"
    page = page_path.read_text(encoding="utf-8")
    # Take out old blocks first, so positions are found on the plain page.
    plain = re.sub(r'<script type="application/json" data-guide-steps="[^"]+">.*?</script>', "", page, flags=re.S)
    inserts = [build_step(plain, spec["setup"], sid, s) for sid, s in spec["steps"].items()]
    out = plain
    for pos, block in sorted(inserts, reverse=True):
        out = out[:pos] + block + out[pos:]
    tag = f'<script src="../../assets/guide-steps.js?v={PLAYER_VERSION}" defer></script>'
    out = re.sub(r'<script src="\.\./\.\./assets/guide-steps\.js[^"]*" defer></script>\n?', "", out)
    out = out.replace("</body>", tag + "\n</body>", 1)
    if check:
        if out != page:
            print(f"STALE: {page_path.relative_to(ROOT)} (run build.py without --check)")
            return 1
        print(f"ok: {page_path.relative_to(ROOT)}")
        return 0
    page_path.write_text(out, encoding="utf-8")
    print(f"wrote {len(inserts)} animation(s) into {page_path.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--check"]
    if not args:
        print(__doc__)
        sys.exit(2)
    try:
        sys.exit(max(build(a, "--check" in sys.argv) for a in args))
    except BuildError as e:
        print("error:", e)
        sys.exit(1)
