import type { ResponseFieldDef } from '../types';

/** One row per record field, so consumers know exactly what `columns` accepts. */
const recordItemFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].recordNo',
    type: 'number',
    description: 'Unique medical record number. Stable identifier for the clinical note.',
  },
  { name: 'data.items[].fileNo', type: 'number', description: 'Patient file number.' },
  {
    name: 'data.items[].visitNo',
    type: 'number',
    description:
      'Visit this record was written against. Matches visitSerial from the PatientVisits endpoints.',
  },
  { name: 'data.items[].recordDate', type: 'string · date', description: 'Record date, YYYY-MM-DD.' },
  { name: 'data.items[].recordTime', type: 'string · time', description: 'Record time, HH:mm:ss.' },
  {
    name: 'data.items[].recordDateTime',
    type: 'string · datetime',
    description: 'Full ISO 8601 timestamp of the record.',
  },
  { name: 'data.items[].doctorId', type: 'number', description: 'Attending doctor code.' },
  { name: 'data.items[].doctorArabicName', type: 'string', description: 'Doctor name in Arabic.' },
  { name: 'data.items[].doctorEnglishName', type: 'string', description: 'Doctor name in English.' },
  {
    name: 'data.items[].clinicId',
    type: 'number',
    description:
      'Clinic (department) code, resolved through the visit the record belongs to. Null if the record has no linked visit.',
  },
  { name: 'data.items[].clinicArabicName', type: 'string', description: 'Clinic name in Arabic.' },
  { name: 'data.items[].clinicEnglishName', type: 'string', description: 'Clinic name in English.' },
  { name: 'data.items[].visitTypeId', type: 'number', description: 'Visit type code.' },
  {
    name: 'data.items[].visitTypeName',
    type: 'string',
    description: 'Visit type label, e.g. "New" or "Follow Up".',
  },
  {
    name: 'data.items[].referralCode',
    type: 'number',
    description: 'Referral indicator, as coded in the hospital system.',
  },
  {
    name: 'data.items[].emergencyCode',
    type: 'number',
    description: 'Emergency indicator, as coded in the hospital system.',
  },
  {
    name: 'data.items[].symptoms',
    type: 'string',
    description: 'Chief complaint recorded by the doctor.',
  },
  {
    name: 'data.items[].significantSigns',
    type: 'string',
    description: 'Significant clinical signs observed.',
  },
  {
    name: 'data.items[].Diagnosis',
    type: 'string',
    description: 'Diagnosis written for the encounter.',
  },
  {
    name: 'data.items[].otherNotes',
    type: 'string',
    description: 'Additional notes attached to the record.',
  },
  {
    name: 'data.items[].complaintDuration',
    type: 'string',
    description: 'How long the complaint had lasted, as free text.',
  },
  {
    name: 'data.items[].bloodPressureSystolic',
    type: 'string',
    description: 'Systolic blood pressure reading.',
  },
  {
    name: 'data.items[].bloodPressureDiastolic',
    type: 'string',
    description: 'Diastolic blood pressure reading.',
  },
  { name: 'data.items[].temperature', type: 'string', description: 'Body temperature in Celsius.' },
  { name: 'data.items[].weight', type: 'string', description: 'Weight in kilograms.' },
  { name: 'data.items[].height', type: 'string', description: 'Height in centimetres.' },
  { name: 'data.items[].icd10Primary', type: 'string', description: 'Primary ICD-10 code.' },
  {
    name: 'data.items[].icd10PrimaryName',
    type: 'string',
    description: 'Description of the primary code, from the ICD10 table.',
  },
  { name: 'data.items[].icd10Secondary', type: 'string', description: 'Second ICD-10 code, if any.' },
  {
    name: 'data.items[].icd10SecondaryName',
    type: 'string',
    description: 'Description of the second code, from the ICD10 table.',
  },
  { name: 'data.items[].icd10Tertiary', type: 'string', description: 'Third ICD-10 code, if any.' },
  {
    name: 'data.items[].icd10TertiaryName',
    type: 'string',
    description: 'Description of the third code, from the ICD10 table.',
  },
  {
    name: 'data.items[].additionalIcd10s',
    type: 'array',
    description:
      'Active diagnoses beyond the three the record holds inline, in the order they were recorded. Entries the clinic removed are excluded, and the array is empty for most records.',
  },
  {
    name: 'data.items[].additionalIcd10s[].code',
    type: 'string',
    description: 'The ICD-10 code.',
  },
  {
    name: 'data.items[].additionalIcd10s[].name',
    type: 'string',
    description: 'Description of the code, from the ICD10 table.',
  },
  {
    name: 'data.items[].additionalIcd10s[].statusCode',
    type: 'number',
    description: 'Status as recorded. Always 1, since removed entries are not returned.',
  },
  {
    name: 'data.items[].investigations',
    type: 'array',
    description:
      'Tests, procedures and items ordered during the encounter, in the order they were ordered.',
  },
  {
    name: 'data.items[].investigations[].serial',
    type: 'number',
    description: 'Unique identifier of the ordered line.',
  },
  {
    name: 'data.items[].investigations[].groupCode',
    type: 'number',
    description: 'Group the item belongs to, as coded in the hospital system.',
  },
  {
    name: 'data.items[].investigations[].code',
    type: 'string',
    description: 'Service or item code.',
  },
  {
    name: 'data.items[].investigations[].name',
    type: 'string',
    description: 'Service or item name, e.g. "TSH" or "Intra Venous Drip".',
  },
  {
    name: 'data.items[].investigations[].cost',
    type: 'number',
    description: 'Price recorded for the line.',
  },
  {
    name: 'data.items[].investigations[].remark',
    type: 'string',
    description: 'Free-text remark on the line.',
  },
  {
    name: 'data.items[].investigations[].tooth',
    type: 'string',
    description: 'Tooth reference, for dental work.',
  },
  {
    name: 'data.items[].investigations[].procedureCode',
    type: 'string',
    description: 'Billing procedure code held on the line ("N/A" when none).',
  },
  {
    name: 'data.items[].investigations[].statusCode',
    type: 'number',
    description: 'Status as recorded; 2 marks a line the clinic removed.',
  },
];

export const medicalRecordsResponseFields: ResponseFieldDef[] = [
  { name: 'success', type: 'boolean', description: 'Whether the request succeeded.' },
  { name: 'message', type: 'string', description: 'Human-readable result message.' },
  {
    name: 'timestamp',
    type: 'string · datetime',
    description: 'ISO 8601 timestamp of the response.',
  },
  {
    name: 'data.fileNo',
    type: 'number',
    description:
      'File number the records belong to. Useful when looking up by National ID, since it echoes back the resolved patient file.',
  },
  {
    name: 'data.items',
    type: 'array',
    description:
      'One object per medical record. Each contains exactly the fields named in the request `columns`, in that order, or all 34 fields listed below when `columns` is omitted. Fields left blank by the clinician come back as null.',
  },
  ...recordItemFields,
  { name: 'data.meta.total', type: 'number', description: 'Total records matching the patient.' },
  {
    name: 'data.meta.getAll',
    type: 'boolean',
    description: 'Whether the whole result set was returned as one page.',
  },
  { name: 'data.meta.pageNumber', type: 'number', description: 'Page returned (one-based).' },
  {
    name: 'data.meta.pageSize',
    type: 'number',
    description: 'Rows per page. Equals `total` when `getAll` is true.',
  },
  { name: 'data.meta.totalPages', type: 'number', description: 'Number of pages available.' },
  { name: 'data.meta.hasNext', type: 'boolean', description: 'Whether a following page exists.' },
  { name: 'data.meta.hasPrev', type: 'boolean', description: 'Whether a preceding page exists.' },
];
