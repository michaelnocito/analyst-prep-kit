// Healthcare migration ladder: the tables, baked so the page needs no server.
// Ported from SQL Dry Run's Healthcare Migration track (6 questions), same data.
// A deliberately small, deliberately dirty patient system on its way into a new EHR:
// 6 patient rows hiding 1 duplicate MRN, missing contacts, a lower-case status code,
// a NULL status, and one visit that points at a patient who does not exist.
// Only one ladder's files are ever loaded at a time, so the names match the other
// ladders' and the page does not have to care which ladder it is running.
const SCHEMA = `
CREATE TABLE legacy_patients (patient_id INTEGER, mrn TEXT, first_name TEXT, last_name TEXT, dob TEXT, email TEXT, phone TEXT, status_code TEXT);
CREATE TABLE encounters (encounter_id INTEGER, patient_id INTEGER, visit_date TEXT, provider_id INTEGER);
`;

const DATA = {"legacy_patients":{"cols":["patient_id","mrn","first_name","last_name","dob","email","phone","status_code"],"rows":[[1,"MRN001","Maria","Santos","1985-03-12","maria@mail.com","555-0101","A"],[2,"MRN002","James","Okafor","1978-11-30",null,"555-0102","I"],[3,"MRN003","Wei","Zhang",null,"wei@mail.com",null,"A"],[4,"MRN001","Maria","Santos","1985-03-12","maria@mail.com","555-0101","A"],[5,"MRN004","Aisha","Bello","1990-07-22",null,null,"d"],[6,"MRN005","John","Smith","1965-01-05",null,"555-0105",null]]},"encounters":{"cols":["encounter_id","patient_id","visit_date","provider_id"],"rows":[[101,1,"2025-02-10",10],[102,1,"2025-04-18",11],[103,2,"2025-03-01",10],[104,3,"2025-05-09",12],[105,99,"2025-06-01",10]]}};
