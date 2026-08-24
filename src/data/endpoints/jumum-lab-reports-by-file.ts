import type { EndpointDef } from '../types';
import {
  exampleLabReportColumns,
  exampleLabResultColumns,
  labReportQueryParams,
} from '../shared/lab-reports-params';
import { labReportsResponseFields } from '../shared/lab-reports-response-fields';
import { labReportsExampleResponse } from '../shared/lab-reports-example-response';

export const jumumLabReportsByFile: EndpointDef = {
  id: 'jumum-lab-reports-by-file',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientLabReportsByFile',
  name: 'PatientLabReportsByFile',
  summary:
    "Jumum branch — retrieve a patient's active laboratory reports by file number, newest first, each with its analyte lines nested under results in printed-report order. Paginated and sortable over the reports, with separate column selection for the report and for each result line.",
  status: 'stable',
  auth: {
    type: 'apiKey',
    headerName: 'X-API-Key',
    description:
      'Requires a valid partner integration key. Include it in the X-API-Key header on every request.',
  },
  hipaaPhi: true,
  params: [
    {
      name: 'fileNo',
      in: 'body',
      type: 'number',
      required: true,
      description: 'Patient file number (p_fileno).',
      example: 100245,
    },
    ...labReportQueryParams,
  ],
  exampleRequest: {
    fileNo: 100245,
    sort: [{ sortBy: 'reportDate', sortDirection: 'desc' }],
    pagination: { getAll: false, pageNumber: 1, pageSize: 20 },
    columns: exampleLabReportColumns,
    resultColumns: exampleLabResultColumns,
  },
  responseFields: labReportsResponseFields,
  exampleResponse: labReportsExampleResponse,
  errors: [
    { code: 400, slug: 'Unknown sort field, unknown column, or invalid pagination' },
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
    { code: 404, slug: 'Patient not found' },
  ],
};
