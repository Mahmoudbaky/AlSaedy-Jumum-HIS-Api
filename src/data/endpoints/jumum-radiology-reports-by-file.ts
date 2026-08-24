import type { EndpointDef } from '../types';
import {
  exampleRadReportColumns,
  radReportQueryParams,
} from '../shared/radiology-reports-params';
import { radReportsResponseFields } from '../shared/radiology-reports-response-fields';
import { radReportsExampleResponse } from '../shared/radiology-reports-example-response';

export const jumumRadiologyReportsByFile: EndpointDef = {
  id: 'jumum-radiology-reports-by-file',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientRadiologyReportsByFile',
  name: 'PatientRadiologyReportsByFile',
  summary:
    "Jumum branch — retrieve a patient's active radiology reports by file number, newest first, each carrying the study performed, the clinical indication and the radiologist's full narrative. Paginated, sortable, and you choose which fields each report carries via the columns array.",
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
    ...radReportQueryParams,
  ],
  exampleRequest: {
    fileNo: 100245,
    sort: [{ sortBy: 'reportDate', sortDirection: 'desc' }],
    pagination: { getAll: false, pageNumber: 1, pageSize: 20 },
    columns: exampleRadReportColumns,
  },
  responseFields: radReportsResponseFields,
  exampleResponse: radReportsExampleResponse,
  errors: [
    { code: 400, slug: 'Unknown sort field, unknown column, or invalid pagination' },
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
    { code: 404, slug: 'Patient not found' },
  ],
};
