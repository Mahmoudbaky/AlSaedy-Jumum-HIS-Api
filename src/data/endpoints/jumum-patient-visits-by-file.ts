import type { EndpointDef } from '../types';
import {
  exampleColumns,
  visitQueryParams,
} from '../shared/patient-visits-params';
import { patientVisitsResponseFields } from '../shared/patient-visits-response-fields';
import { patientVisitsExampleResponse } from '../shared/patient-visits-example-response';

export const jumumPatientVisitsByFile: EndpointDef = {
  id: 'jumum-patient-visits-by-file',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientVisitsByFile',
  name: 'PatientVisitsByFile',
  summary:
    "Jumum branch — retrieve a patient's active visit history by file number, newest first; cancelled visits are excluded. Results are paginated, sortable on any visit field, and you choose which fields each item carries via the columns array.",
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
    ...visitQueryParams,
  ],
  exampleRequest: {
    fileNo: 100245,
    sort: [{ sortBy: 'visitDate', sortDirection: 'desc' }],
    pagination: { getAll: false, pageNumber: 1, pageSize: 20 },
    columns: exampleColumns,
  },
  responseFields: patientVisitsResponseFields,
  exampleResponse: patientVisitsExampleResponse,
  errors: [
    { code: 400, slug: 'Unknown sort field, unknown column, or invalid pagination' },
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
    { code: 404, slug: 'Patient not found' },
  ],
};
