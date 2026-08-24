import type { ParamDef } from '../types';
import { visitQueryParams } from './patient-visits-params';

/** Every field a radiology report can expose. */
export const radReportFieldNames = [
  'reportNo',
  'reportDate',
  'reportTime',
  'reportDateTime',
  'fileNo',
  'patientName',
  'clinicId',
  'clinicArabicName',
  'clinicEnglishName',
  'doctorId',
  'doctorArabicName',
  'doctorEnglishName',
  'outsideDoctorName',
  'itemCode',
  'itemName',
  'visitNo',
  'diagnose',
  'reportText',
] as const;

/** Columns used by the worked example, kept in sync with the example response. */
export const exampleRadReportColumns = [
  'reportNo',
  'reportDate',
  'itemName',
  'diagnose',
  'reportText',
  'doctorEnglishName',
];

/** The shared envelope, reworded for radiology reports. */
export const radReportQueryParams: ParamDef[] = visitQueryParams.map((param) => {
  switch (param.name) {
    case 'sort':
      return {
        ...param,
        description:
          'Ordering rules, applied in the order given (up to 5). Defaults to newest report first when omitted.',
        example: [{ sortBy: 'reportDate', sortDirection: 'desc' }],
      };
    case 'sort[].sortBy':
      return {
        ...param,
        description:
          'Field to sort on. Accepts any field in the response table below except reportText (long text) and clinicArabicName / clinicEnglishName / doctorArabicName / doctorEnglishName, which are resolved from the HIS database after the query — sort by clinicId or doctorId instead.',
        example: 'reportDate',
      };
    case 'pagination':
      return {
        ...param,
        description:
          'Page selection over the active reports. Omit the whole object to get the first 20. Results are always ordered deterministically, so a report never appears on two pages.',
      };
    case 'pagination.getAll':
      return {
        ...param,
        description:
          'Return every report as a single page, ignoring pageNumber and pageSize. Defaults to false.',
      };
    case 'pagination.pageSize':
      return {
        ...param,
        description:
          'Reports per page, maximum 500. 0 or omitted is treated as 20; a larger value returns 400. Each report carries its full narrative in reportText, so large pages return proportionally more data.',
      };
    case 'columns':
      return {
        ...param,
        description:
          'Restricts each report to exactly these fields, in the order given, so you receive only the data you need — exclude reportText when you only want the study list. Omit columns entirely for all 18 fields. An unrecognised name returns 400 listing the valid ones.',
        example: exampleRadReportColumns,
      };
    default:
      return param;
  }
});
