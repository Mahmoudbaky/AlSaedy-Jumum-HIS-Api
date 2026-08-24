import type { ResponseFieldDef } from '../types';

/** One row per report field, so consumers know exactly what `columns` accepts. */
const reportItemFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].reportNo',
    type: 'number',
    description: 'Unique laboratory report number. Stable identifier for the report.',
  },
  { name: 'data.items[].reportDate', type: 'string · date', description: 'Report date, YYYY-MM-DD.' },
  { name: 'data.items[].reportTime', type: 'string · time', description: 'Report time, HH:mm:ss.' },
  {
    name: 'data.items[].reportDateTime',
    type: 'string · datetime',
    description: 'Full ISO 8601 timestamp of the report.',
  },
  { name: 'data.items[].fileNo', type: 'number', description: 'Patient file number.' },
  {
    name: 'data.items[].patientName',
    type: 'string',
    description: 'Patient name as recorded on the report itself.',
  },
  {
    name: 'data.items[].clinicId',
    type: 'number',
    description: 'Clinic (department) that ordered the report.',
  },
  {
    name: 'data.items[].clinicArabicName',
    type: 'string',
    description: 'Clinic name in Arabic, resolved from the HIS database. Not sortable.',
  },
  {
    name: 'data.items[].clinicEnglishName',
    type: 'string',
    description: 'Clinic name in English, resolved from the HIS database. Not sortable.',
  },
  { name: 'data.items[].doctorId', type: 'number', description: 'Doctor who ordered the report.' },
  {
    name: 'data.items[].doctorArabicName',
    type: 'string',
    description: 'Doctor name in Arabic, resolved from the HIS database. Not sortable.',
  },
  {
    name: 'data.items[].doctorEnglishName',
    type: 'string',
    description: 'Doctor name in English, resolved from the HIS database. Not sortable.',
  },
  {
    name: 'data.items[].visitNo',
    type: 'number',
    description: 'Visit the report was ordered under. Matches visitSerial from the PatientVisits endpoints.',
  },
  {
    name: 'data.items[].resultCount',
    type: 'number',
    description: 'Number of result lines on the report, returned whether or not results is selected.',
  },
  {
    name: 'data.items[].results',
    type: 'array',
    description:
      'The report lines, in printed-report order: each ordered panel together, and within a panel the line order held in LabItems.I_GCode. Shaped by resultColumns; omit "results" from columns to get report headers only.',
  },
];

/** One row per result-line field, for `resultColumns`. */
const resultLineFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].results[].resultSerial',
    type: 'number',
    description: 'Unique identifier of this result line.',
  },
  {
    name: 'data.items[].results[].itemCode',
    type: 'number',
    description: 'Code of the ordered test (the panel this line belongs to).',
  },
  {
    name: 'data.items[].results[].order',
    type: 'number',
    description: "The line's position within its panel — the report's printed order.",
  },
  {
    name: 'data.items[].results[].panelName',
    type: 'string',
    description: 'Name of the ordered test, e.g. "CBC" or "Urine Analysis".',
  },
  {
    name: 'data.items[].results[].testName',
    type: 'string',
    description:
      'The individual analyte within the panel, e.g. "Haemoglobin". Null on the panel\'s own title line.',
  },
  {
    name: 'data.items[].results[].result',
    type: 'string',
    description:
      'Measured value as recorded, e.g. "9.5" or "Turbid". Null on heading lines and on lines left blank.',
  },
  {
    name: 'data.items[].results[].unit',
    type: 'string',
    description: 'Unit of measurement, e.g. "g/dl".',
  },
  {
    name: 'data.items[].results[].normalRange',
    type: 'string',
    description: 'Reference range for the analyte, e.g. "4.00 - 11.00" or "Male: 13.5 -17.5".',
  },
  {
    name: 'data.items[].results[].normalRangeAlt',
    type: 'string',
    description:
      'Second reference range where the analyte has one, typically the female range when normalRange gives the male one.',
  },
  {
    name: 'data.items[].results[].isHeading',
    type: 'boolean',
    description:
      'True for section titles such as the panel name or "Differential count", which carry no measured value.',
  },
];

export const labReportsResponseFields: ResponseFieldDef[] = [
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
      'File number the reports belong to. Useful when looking up by National ID, since it echoes back the resolved patient file.',
  },
  {
    name: 'data.items',
    type: 'array',
    description:
      'One object per active laboratory report, newest first by default — cancelled reports are not returned. Each contains exactly the fields named in columns, in that order, or all 15 fields when columns is omitted.',
  },
  ...reportItemFields,
  ...resultLineFields,
  { name: 'data.meta.total', type: 'number', description: 'Total active reports for the patient.' },
  {
    name: 'data.meta.getAll',
    type: 'boolean',
    description: 'Whether the whole result set was returned as one page.',
  },
  { name: 'data.meta.pageNumber', type: 'number', description: 'Page returned (one-based).' },
  {
    name: 'data.meta.pageSize',
    type: 'number',
    description: 'Reports per page. Equals `total` when `getAll` is true.',
  },
  { name: 'data.meta.totalPages', type: 'number', description: 'Number of pages available.' },
  { name: 'data.meta.hasNext', type: 'boolean', description: 'Whether a following page exists.' },
  { name: 'data.meta.hasPrev', type: 'boolean', description: 'Whether a preceding page exists.' },
];
