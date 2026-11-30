// Ladder: a patient-record migration into a new EHR. Junior analyst on the data team.
// Ported from SQL Dry Run's Healthcare Migration track (6 questions). Every query here
// was run against the baked tables before it was written down.
// rows = the row count the learner should get back.
//
// The order is the order the real work happens in: count the source, find the
// duplicates, fill the blanks the target will reject, map the old codes, find the
// orphans a foreign key will bounce, and only then trust a per-patient total.
//
// Drill 6 is the one that has to land. Count rows instead of visits and every patient
// with no visits shows 1; group by MRN instead of patient and the duplicate hides.

const LADDER = {
  name: "Healthcare migration, patient records",
  short: "Healthcare migration",
  blurb: "An old patient system is moving into a new EHR. Check the source, catch the duplicates and dirty codes, and find the visits that would fail the load before they do.",
  grain: {
    legacy_patients: 'one row = one patient record in the old system (duplicates possible)',
    encounters:      'one row = one visit'
  },
  footnote: 'The reading half of this practice is the migration series: ' +
            '<a href="../guides/migration-profiling/">profiling the old system</a> &middot; ' +
            '<a href="../guides/sql-find-duplicates/">finding duplicates</a> &middot; ' +
            '<a href="../guides/sql-anti-join/">the anti-join</a>.',
  drills: [

  { adds: 'Count the rows, then count the keys',
    q: 'How many patient rows came out of the old system, and how many distinct MRNs?',
    why: 'The first query in any migration. If the two numbers differ, duplicates are hiding in the source.',
    guide: { href: '../guides/migration-profiling/', label: 'Read: profiling the old system' },
    header:
`-- Purpose: Row count against key count before anything moves
-- Source:  legacy_patients, one row = one patient record in the old system`,
    sql:
`SELECT COUNT(*) AS total_rows,
       COUNT(DISTINCT mrn) AS distinct_mrns
FROM legacy_patients;`,
    pre: "Six rows came out. Will there be six distinct MRNs?",
    rows: 1 },

  { adds: 'Find the duplicates with GROUP BY and HAVING',
    q: 'Which MRNs appear more than once, so they can be merged before the load?',
    why: 'GROUP BY the natural key, HAVING COUNT(*) > 1. Duplicate patients are the most common EHR migration problem.',
    guide: { href: '../guides/sql-find-duplicates/', label: 'Read: finding duplicates' },
    header:
`-- Purpose: MRNs that appear more than once, to merge before load
-- Source:  legacy_patients, one row = one patient record in the old system`,
    sql:
`SELECT mrn, COUNT(*) AS n
FROM legacy_patients
GROUP BY mrn
HAVING COUNT(*) > 1;`,
    pre: "Drill 1 said 6 rows and 5 MRNs. How many MRNs will this return?",
    rows: 1 },

  { adds: 'Fill blanks the new system will reject with COALESCE',
    q: 'The new EHR needs a contact for every patient. Use email, then phone, then the text NO CONTACT ON FILE.',
    why: 'A NOT NULL column in the target rejects blanks. COALESCE gives a fallback so no patient is silently dropped.',
    guide: { href: '../guides/sql-null/', label: 'Read: NULL in SQL' },
    header:
`-- Purpose: One non-blank contact per patient record for the new EHR
-- Source:  legacy_patients, one row = one patient record in the old system`,
    sql:
`SELECT mrn,
       COALESCE(email, phone, 'NO CONTACT ON FILE') AS contact
FROM legacy_patients;`,
    pre: "How many patients will end up with NO CONTACT ON FILE?",
    rows: 6 },

  { adds: 'Map the old codes with CASE and UPPER',
    q: 'Map status_code to the new labels: A to Active, I to Inactive, D to Deceased, anything else to Needs Review. The old codes are not all the same case.',
    why: 'UPPER cleans the case first, and ELSE keeps unknown and blank codes visible instead of losing them.',
    guide: { href: '../guides/sql-case-expression/', label: 'Read: the CASE expression' },
    header:
`-- Purpose: Crosswalk legacy status codes to the new system's labels
-- Source:  legacy_patients, one row = one patient record in the old system`,
    sql:
`SELECT mrn,
       CASE UPPER(status_code)
         WHEN 'A' THEN 'Active'
         WHEN 'I' THEN 'Inactive'
         WHEN 'D' THEN 'Deceased'
         ELSE 'Needs Review'
       END AS status_label
FROM legacy_patients;`,
    pre: "One code is a lower-case d. Without UPPER, which label would it get?",
    rows: 6 },

  { adds: 'Find the orphans with a LEFT JOIN and IS NULL',
    q: 'Which visits point at a patient that does not exist? The new system will reject them on load.',
    why: 'The anti-join: keep every visit, then keep only the ones that found no patient. These break a foreign key.',
    guide: { href: '../guides/sql-anti-join/', label: 'Read: the anti-join' },
    header:
`-- Purpose: Visits with no matching patient, which would fail the foreign key on load
-- Source:  encounters, one row = one visit
--          legacy_patients, one row = one patient record in the old system`,
    sql:
`SELECT e.encounter_id, e.patient_id
FROM encounters e
LEFT JOIN legacy_patients p ON e.patient_id = p.patient_id
WHERE p.patient_id IS NULL;`,
    pre: "Five visits. How many have no patient behind them?",
    rows: 1 },

  { adds: 'Count visits per patient without inflating the total',
    q: 'How many visits does each patient record have? Patients with no visits must show 0.',
    why: 'LEFT JOIN keeps every patient, COUNT of the visit id gives 0 where COUNT(*) gives 1, and grouping by patient_id keeps the duplicate MRN as two records.',
    guide: { href: '../guides/sql-join-duplicate-rows/', label: 'Read: why a join adds rows' },
    header:
`-- Purpose: Visit count per patient record, zeros included, before trusting any total
-- Source:  legacy_patients, one row = one patient record in the old system
--          encounters, one row = one visit`,
    sql:
`SELECT p.mrn, COUNT(e.encounter_id) AS encounter_count
FROM legacy_patients p
LEFT JOIN encounters e ON p.patient_id = e.patient_id
GROUP BY p.patient_id, p.mrn;`,
    pre: "MRN001 is in the old system twice. Will both of its rows show the same count?",
    rows: 6 }

  ]
};
