import type { ParamDef } from '../types';
import { visitQueryParams } from './patient-visits-params';

/** Every field a lab report can expose. */
export const labReportFieldNames = [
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
  'visitNo',
  'resultCount',
  'results',
] as const;

/** Every field a single result line can expose. */
export const labResultFieldNames = [
  'resultSerial',
  'itemCode',
  'order',
  'panelName',
  'testName',
  'result',
  'unit',
  'normalRange',
  'normalRangeAlt',
  'isHeading',
] as const;

/** Columns used by the worked example, kept in sync with the example response. */
export const exampleLabReportColumns = [
  'reportNo',
  'reportDate',
  'clinicEnglishName',
  'doctorEnglishName',
  'resultCount',
  'results',
];

export const exampleLabResultColumns = [
  'order',
  'panelName',
  'testName',
  'result',
  'unit',
  'normalRange',
];

/**
 * The visit envelope, reworded for reports, plus the one field lab adds:
 * `resultColumns`, which shapes each line inside the nested `results` array.
 */
export const labReportQueryParams: ParamDef[] = [
  ...visitQueryParams.map((param) => {
    switch (param.name) {
      case 'sort':
        return {
          ...param,
          description:
            'Ordering rules for the reports, applied in the order given (up to 5). Defaults to newest report first. Result lines are always returned in printed-report order and are not affected by this.',
          example: [{ sortBy: 'reportDate', sortDirection: 'desc' }],
        };
      case 'sort[].sortBy':
        return {
          ...param,
          description:
            'Report field to sort on. Accepts any report field except clinicArabicName / clinicEnglishName / doctorArabicName / doctorEnglishName / resultCount / results, which are assembled after the query — sort by clinicId or doctorId instead.',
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
            'Reports per page, maximum 500. 0 or omitted is treated as 20; a larger value returns 400. Each report carries its own result lines, so large pages return proportionally more data.',
        };
      case 'columns':
        return {
          ...param,
          description:
            'Restricts each report to exactly these fields, in the order given. Include "results" to get the nested result lines and omit it to get report headers only; "resultCount" is returned either way. Omit columns entirely for all 15 fields. An unrecognised name returns 400 listing the valid ones.',
          example: exampleLabReportColumns,
        };
      default:
        return param;
    }
  }),
  {
    name: 'resultColumns',
    in: 'body',
    type: 'array<string>',
    required: false,
    description:
      'Restricts each line inside results to exactly these fields, in the order given. Omit for all 10. Ignored when results is not among the selected columns.',
    example: exampleLabResultColumns,
  },
];
