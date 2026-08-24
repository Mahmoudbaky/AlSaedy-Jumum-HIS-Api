import type { ResponseFieldDef } from '../types';

/** One row per visit field, so consumers know exactly what `columns` accepts. */
const visitItemFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].visitSerial',
    type: 'number',
    description: 'Unique serial of the visit. Stable identifier for the encounter.',
  },
  { name: 'data.items[].fileNo', type: 'number', description: 'Patient file number.' },
  { name: 'data.items[].visitDate', type: 'string · date', description: 'Visit date, YYYY-MM-DD.' },
  { name: 'data.items[].visitTime', type: 'string · time', description: 'Visit time, HH:mm:ss.' },
  {
    name: 'data.items[].visitDateTime',
    type: 'string · datetime',
    description: 'Full ISO 8601 timestamp of the visit.',
  },
  { name: 'data.items[].clinicId', type: 'number', description: 'Clinic (department) code.' },
  { name: 'data.items[].clinicArabicName', type: 'string', description: 'Clinic name in Arabic.' },
  { name: 'data.items[].clinicEnglishName', type: 'string', description: 'Clinic name in English.' },
  { name: 'data.items[].doctorId', type: 'number', description: 'Attending doctor code.' },
  { name: 'data.items[].doctorArabicName', type: 'string', description: 'Doctor name in Arabic.' },
  { name: 'data.items[].doctorEnglishName', type: 'string', description: 'Doctor name in English.' },
  { name: 'data.items[].visitTypeId', type: 'number', description: 'Visit type code.' },
  {
    name: 'data.items[].visitTypeName',
    type: 'string',
    description: 'Visit type label, e.g. "New" or "Follow Up".',
  },
  {
    name: 'data.items[].patientClassId',
    type: 'number',
    description: 'Patient class code for the visit (cash, company, …).',
  },
  {
    name: 'data.items[].patientClassName',
    type: 'string',
    description: 'Patient class label as recorded in the hospital system.',
  },
  {
    name: 'data.items[].episodeNo',
    type: 'number',
    description: 'Episode of care this visit belongs to; repeat visits share an episode.',
  },
];

export const patientVisitsResponseFields: ResponseFieldDef[] = [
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
      'File number the visits belong to. Useful when looking up by National ID, since it echoes back the resolved patient file.',
  },
  {
    name: 'data.items',
    type: 'array',
    description:
      'One object per active visit — cancelled visits are not returned. Each contains exactly the fields named in the request `columns`, in that order, or all 16 fields listed below when `columns` is omitted.',
  },
  ...visitItemFields,
  { name: 'data.meta.total', type: 'number', description: 'Total active visits for the patient.' },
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
