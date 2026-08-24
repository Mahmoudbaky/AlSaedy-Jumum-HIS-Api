import type { ResponseFieldDef } from '../types';

export const patientSearchResponseFields: ResponseFieldDef[] = [
  { name: 'success', type: 'boolean', description: 'Whether the request succeeded.' },
  { name: 'message', type: 'string', description: 'Human-readable result message.' },
  {
    name: 'timestamp',
    type: 'string · datetime',
    description: 'ISO 8601 timestamp of the response.',
  },
  {
    name: 'data.items',
    type: 'array',
    description:
      'One object per matching patient, alphabetical by Arabic name by default. Each contains exactly the fields named in columns, in that order, or all 12 fields when columns is omitted.',
  },
  {
    name: 'data.items[].fileNo',
    type: 'number',
    description:
      'Patient file number. Pass this to the visit, clinical, laboratory, radiology and invoice endpoints.',
  },
  {
    name: 'data.items[].idNo',
    type: 'string',
    description: 'National ID or Ekama number on file.',
  },
  { name: 'data.items[].arabicName', type: 'string', description: 'Full name in Arabic.' },
  {
    name: 'data.items[].englishName',
    type: 'string',
    description:
      'Full name in English, stored as a vowel-less transliteration ("Mhmd Ahmd" rather than "Mohamed Ahmed").',
  },
  {
    name: 'data.items[].gender',
    type: 'string',
    description: '"male" or "female"; null when unrecorded.',
  },
  {
    name: 'data.items[].birthDate',
    type: 'string · date',
    description: 'Date of birth, YYYY-MM-DD.',
  },
  {
    name: 'data.items[].registrationDate',
    type: 'string · date',
    description: 'Date the patient file was opened, YYYY-MM-DD.',
  },
  { name: 'data.items[].address', type: 'string', description: 'Address as recorded.' },
  { name: 'data.items[].mobileNo', type: 'string', description: 'Mobile phone number.' },
  {
    name: 'data.items[].nationality',
    type: 'string',
    description: 'Nationality in English, e.g. "Saudi".',
  },
  {
    name: 'data.items[].patientClassId',
    type: 'number',
    description: 'Class code: 1 cash, 2 discount scheme, 3 insurance contract, 4 no file.',
  },
  {
    name: 'data.items[].patientClassName',
    type: 'string',
    description: 'Class label as stored, in Arabic.',
  },
  { name: 'data.meta.total', type: 'number', description: 'Total patients matching the term.' },
  {
    name: 'data.meta.getAll',
    type: 'boolean',
    description: 'Whether the whole result set was returned as one page.',
  },
  { name: 'data.meta.pageNumber', type: 'number', description: 'Page returned (one-based).' },
  {
    name: 'data.meta.pageSize',
    type: 'number',
    description: 'Matches per page. Equals `total` when `getAll` is true.',
  },
  { name: 'data.meta.totalPages', type: 'number', description: 'Number of pages available.' },
  { name: 'data.meta.hasNext', type: 'boolean', description: 'Whether a following page exists.' },
  { name: 'data.meta.hasPrev', type: 'boolean', description: 'Whether a preceding page exists.' },
];
