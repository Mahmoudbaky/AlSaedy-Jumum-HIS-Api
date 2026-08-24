import type { EndpointDef } from '../types';
import {
  exampleLabReportColumns,
  exampleLabResultColumns,
  labReportQueryParams,
} from '../shared/lab-reports-params';
import { labReportsResponseFields } from '../shared/lab-reports-response-fields';
import { labReportsExampleResponse } from '../shared/lab-reports-example-response';

export const jumumLabReportsById: EndpointDef = {
  id: 'jumum-lab-reports-by-id',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientLabReportsByID',
  name: 'PatientLabReportsByID',
  summary:
    "Jumum branch — retrieve a patient's active laboratory reports using the National ID or Ekama number; cancelled reports are excluded. Resolves the patient file first, then returns the same paginated report list with nested result lines as PatientLabReportsByFile, echoing the resolved file number back as data.fileNo.",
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
    ...labReportQueryParams,
  ],
  exampleRequest: {
    identifier: '1234567890',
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
