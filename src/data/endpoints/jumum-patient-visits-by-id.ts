import type { EndpointDef } from '../types';
import {
  exampleColumns,
  visitQueryParams,
} from '../shared/patient-visits-params';
import { patientVisitsResponseFields } from '../shared/patient-visits-response-fields';
import { patientVisitsExampleResponse } from '../shared/patient-visits-example-response';

export const jumumPatientVisitsById: EndpointDef = {
  id: 'jumum-patient-visits-by-id',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientVisitsByID',
  name: 'PatientVisitsByID',
  summary:
    "Jumum branch — retrieve a patient's active visit history using the National ID or Ekama number; cancelled visits are excluded. Resolves the patient file first, then returns the same paginated, sortable and column-selectable visit list as PatientVisitsByFile, echoing the resolved file number back as data.fileNo.",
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
      name: 'identifier',
      in: 'body',
      type: 'string',
      required: true,
      description: 'National ID or Ekama number.',
      example: '1234567890',
    },
    ...visitQueryParams,
  ],
  exampleRequest: {
    identifier: '1234567890',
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
