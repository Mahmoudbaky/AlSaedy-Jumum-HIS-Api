import type { ParamDef } from '../types';
import { visitQueryParams } from './patient-visits-params';

/**
 * Every field a medical record can expose. Valid in `columns`; all of them are
 * valid in `sort[].sortBy` except `clinicalSheet`, which is a long-text column
 * the database cannot sort on.
 */
export const medicalRecordFieldNames = [
  'recordNo',
  'fileNo',
  'visitNo',
  'recordDate',
  'recordTime',
  'recordDateTime',
  'doctorId',
  'doctorArabicName',
  'doctorEnglishName',
  'clinicId',
  'clinicArabicName',
  'clinicEnglishName',
  'visitTypeId',
  'visitTypeName',
  'referralCode',
  'emergencyCode',
  'symptoms',
  'significantSigns',
  'Diagnosis',
  'otherNotes',
  'complaintDuration',
  'bloodPressureSystolic',
  'bloodPressureDiastolic',
  'temperature',
  'weight',
  'height',
  'icd10Primary',
  'icd10PrimaryName',
  'icd10Secondary',
  'icd10SecondaryName',
  'icd10Tertiary',
  'icd10TertiaryName',
  'additionalIcd10s',
  'investigations',
] as const;

/** Columns used by the worked example, kept in sync with the example response. */
export const exampleMedicalRecordColumns = [
  'recordNo',
  'recordDate',
  'symptoms',
  'Diagnosis',
  'icd10Primary',
  'icd10PrimaryName',
  'additionalIcd10s',
  'investigations',
];

/**
 * The same envelope the visit endpoints use, with the wording adjusted for
 * records: the sort example targets recordDate, sortBy excludes the long-text
 * column, and the columns example matches the sample response.
 */
export const medicalRecordQueryParams: ParamDef[] = visitQueryParams.map((param) => {
  switch (param.name) {
    case 'sort':
      return {
        ...param,
        description:
          'Ordering rules, applied in the order given (up to 5). Defaults to newest record first when omitted.',
        example: [{ sortBy: 'recordDate', sortDirection: 'desc' }],
      };
    case 'sort[].sortBy':
      return {
        ...param,
        description:
          'Field to sort on. Accepts any field in the response table below except additionalIcd10s and investigations, which are nested collections; anything else returns 400.',
        example: 'recordDate',
      };
    case 'pagination':
      return {
        ...param,
        description:
          'Page selection. Omit the whole object to get the first 20 records. Results are always ordered deterministically, so a row never appears on two pages.',
      };
    case 'pagination.getAll':
      return {
        ...param,
        description:
          'Return every record as a single page, ignoring pageNumber and pageSize. Defaults to false.',
      };
    case 'columns':
      return {
        ...param,
        description:
          'Restricts each item to exactly these fields, in the order given, so you receive only the data you need. Omit it (or send an empty array) to get all 34 fields, including the nested additionalIcd10s and investigations arrays. An unrecognised name returns 400 listing the valid ones.',
        example: exampleMedicalRecordColumns,
      };
    default:
      return param;
  }
});
