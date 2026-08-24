import type { EndpointDef } from '../types';
import {
  exampleRadReportColumns,
  radReportQueryParams,
} from '../shared/radiology-reports-params';
import { radReportsResponseFields } from '../shared/radiology-reports-response-fields';
import { radReportsExampleResponse } from '../shared/radiology-reports-example-response';

export const jumumRadiologyReportsById: EndpointDef = {
  id: 'jumum-radiology-reports-by-id',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientRadiologyReportsByID',
  name: 'PatientRadiologyReportsByID',
  summary:
    "Jumum branch — retrieve a patient's active radiology reports using the National ID or Ekama number; cancelled reports are excluded. Resolves the patient file first, then returns the same paginated report list as PatientRadiologyReportsByFile, echoing the resolved file number back as data.fileNo.",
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
    ...radReportQueryParams,
  ],
  exampleRequest: {
    identifier: '1234567890',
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
