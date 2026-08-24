import type { ParamDef } from '../types';

/**
 * Every field a visit row can expose. Valid both in `columns` and in
 * `sort[].sortBy`; each one is documented in the response table.
 */
export const visitFieldNames = [
  'visitSerial',
  'fileNo',
  'visitDate',
  'visitTime',
  'visitDateTime',
  'clinicId',
  'clinicArabicName',
  'clinicEnglishName',
  'doctorId',
  'doctorArabicName',
  'doctorEnglishName',
  'visitTypeId',
  'visitTypeName',
  'patientClassId',
  'patientClassName',
  'episodeNo',
] as const;

/** Columns used by the worked example, kept in sync with the example response. */
export const exampleColumns = [
  'visitSerial',
  'visitDate',
  'visitTime',
  'clinicEnglishName',
  'doctorEnglishName',
  'visitTypeName',
];

/**
 * The sort / pagination / columns envelope shared by both visit endpoints. Only
 * the patient identity parameter (`fileNo` or `identifier`) differs between them.
 */
export const visitQueryParams: ParamDef[] = [
  {
    name: 'sort',
    in: 'body',
    type: 'array<object>',
    required: false,
    description:
      'Ordering rules, applied in the order given (up to 5). Defaults to newest visit first when omitted.',
    example: [{ sortBy: 'visitDate', sortDirection: 'desc' }],
  },
  {
    name: 'sort[].sortBy',
    in: 'body',
    type: 'string',
    required: false,
    description:
      'Field to sort on. Accepts any field name listed in the response table below; anything else returns 400.',
    example: 'visitDate',
  },
  {
    name: 'sort[].sortDirection',
    in: 'body',
    type: 'string',
    required: false,
    description: 'Either "asc" or "desc" (case-insensitive). Defaults to "desc".',
    example: 'desc',
  },
  {
    name: 'pagination',
    in: 'body',
    type: 'object',
    required: false,
    description:
      'Page selection. Omit the whole object to get the first 20 visits. Results are always ordered deterministically, so a row never appears on two pages.',
    example: { getAll: false, pageNumber: 1, pageSize: 20 },
  },
  {
    name: 'pagination.getAll',
    in: 'body',
    type: 'boolean',
    required: false,
    description:
      'Return every visit as a single page, ignoring pageNumber and pageSize. Defaults to false.',
    example: false,
  },
  {
    name: 'pagination.pageNumber',
    in: 'body',
    type: 'number',
    required: false,
    description: 'One-based page number. 0 or omitted is treated as page 1.',
    example: 1,
  },
  {
    name: 'pagination.pageSize',
    in: 'body',
    type: 'number',
    required: false,
    description:
      'Rows per page, maximum 500. 0 or omitted is treated as 20; a larger value returns 400.',
    example: 20,
  },
  {
    name: 'columns',
    in: 'body',
    type: 'array<string>',
    required: false,
    description:
      'Restricts each item to exactly these fields, in the order given, so you receive only the data you need. Omit it (or send an empty array) to get all 16 fields. An unrecognised name returns 400 listing the valid ones.',
    example: exampleColumns,
  },
];
