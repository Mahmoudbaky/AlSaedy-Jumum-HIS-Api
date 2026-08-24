import type { ResponseFieldDef } from '../types';

/** One row per report field, so consumers know exactly what `columns` accepts. */
const radItemFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].reportNo',
    type: 'number',
    description: 'Unique radiology report number. Stable identifier for the report.',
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
    description: 'Clinic (department) that ordered the study.',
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
  { name: 'data.items[].doctorId', type: 'number', description: 'Doctor who ordered the study.' },
  {
    name: 'data.items[].doctorArabicName',
    type: 'string',
    description: 'Ordering doctor name in Arabic, resolved from the HIS database. Not sortable.',
  },
  {
    name: 'data.items[].doctorEnglishName',
    type: 'string',
    description: 'Ordering doctor name in English, resolved from the HIS database. Not sortable.',
  },
  {
    name: 'data.items[].outsideDoctorName',
    type: 'string',
    description:
      'Free-text doctor name held on the report itself, typically the reporting radiologist (sometimes recorded generically, e.g. "Radiology Specialist"). Unlike doctorEnglishName it is not a coded reference.',
  },
  { name: 'data.items[].itemCode', type: 'number', description: 'Code of the item (study) performed.' },
  {
    name: 'data.items[].itemName',
    type: 'string',
    description: 'Name of the item (study) performed, e.g. "Chest Xray P.A." or "Abdomen Sonar".',
  },
  {
    name: 'data.items[].visitNo',
    type: 'number',
    description:
      'Visit the study was ordered under. Matches visitSerial from the PatientVisits endpoints.',
  },
  {
    name: 'data.items[].diagnose',
    type: 'string',
    description: 'Reason the study was requested, as written by the referring doctor.',
  },
  {
    name: 'data.items[].reportText',
    type: 'string · long text',
    description:
      "The radiologist's narrative — findings and impression. Present on virtually every report and typically about a kilobyte. Cannot be used in sort.",
  },
];

export const radReportsResponseFields: ResponseFieldDef[] = [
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
      'One object per active radiology report, newest first by default — cancelled reports are not returned. Each contains exactly the fields named in columns, in that order, or all 18 fields when columns is omitted.',
  },
  ...radItemFields,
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
