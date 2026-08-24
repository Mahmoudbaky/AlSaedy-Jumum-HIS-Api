import type { ParamDef } from '../types';
import { visitQueryParams } from './patient-visits-params';

/** Every field a matched patient can expose. */
export const patientSearchFieldNames = [
  'fileNo',
  'idNo',
  'arabicName',
  'englishName',
  'gender',
  'birthDate',
  'registrationDate',
  'address',
  'mobileNo',
  'nationality',
  'patientClassId',
  'patientClassName',
] as const;

/** Columns used by the worked example, kept in sync with the example response. */
export const examplePatientSearchColumns = [
  'fileNo',
  'idNo',
  'arabicName',
  'englishName',
  'gender',
  'birthDate',
  'mobileNo',
];

/** The shared envelope, reworded for a search over patients. */
export const patientSearchQueryParams: ParamDef[] = visitQueryParams.map((param) => {
  switch (param.name) {
    case 'sort':
      return {
        ...param,
        description:
          'Ordering rules, applied in the order given (up to 5). Defaults to alphabetical by Arabic name.',
        example: [{ sortBy: 'arabicName', sortDirection: 'asc' }],
      };
    case 'sort[].sortBy':
      return {
        ...param,
        description:
          'Field to sort on. Every field in the response table below is valid; anything else returns 400.',
        example: 'arabicName',
      };
    case 'pagination':
      return {
        ...param,
        description:
          'Page selection over the matches. Omit the whole object to get the first 20. A short term can match thousands of patients, so page rather than fetching everything.',
      };
    case 'pagination.getAll':
      return {
        ...param,
        description:
          'Return every match as a single page, ignoring pageNumber and pageSize. Use with care on common names. Defaults to false.',
      };
    case 'pagination.pageSize':
      return {
        ...param,
        description:
          'Matches per page, maximum 500. 0 or omitted is treated as 20; a larger value returns 400.',
      };
    case 'columns':
      return {
        ...param,
        description:
          'Restricts each match to exactly these fields, in the order given. Omit it (or send an empty array) to get all 12 fields. An unrecognised name returns 400 listing the valid ones.',
        example: examplePatientSearchColumns,
      };
    default:
      return param;
  }
});
