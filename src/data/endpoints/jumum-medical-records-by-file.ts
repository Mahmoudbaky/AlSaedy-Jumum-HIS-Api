import type { EndpointDef } from '../types';
import {
  exampleMedicalRecordColumns,
  medicalRecordQueryParams,
} from '../shared/medical-records-params';
import { medicalRecordsResponseFields } from '../shared/medical-records-response-fields';
import { medicalRecordsExampleResponse } from '../shared/medical-records-example-response';

export const jumumMedicalRecordsByFile: EndpointDef = {
  id: 'jumum-medical-records-by-file',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientMedicalRecordsByFile',
  name: 'PatientMedicalRecordsByFile',
  summary:
    "Jumum branch — retrieve a patient's clinical records by file number, newest first — complaint, signs, diagnosis, vitals and ICD-10 codes per encounter. Paginated, sortable, and you choose which fields each item carries via the columns array.",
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
    ...medicalRecordQueryParams,
  ],
  exampleRequest: {
    fileNo: 100245,
    sort: [{ sortBy: 'recordDate', sortDirection: 'desc' }],
    pagination: { getAll: false, pageNumber: 1, pageSize: 20 },
    columns: exampleMedicalRecordColumns,
  },
  responseFields: medicalRecordsResponseFields,
  exampleResponse: medicalRecordsExampleResponse,
  errors: [
    { code: 400, slug: 'Unknown sort field, unknown column, or invalid pagination' },
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
    { code: 404, slug: 'Patient not found' },
  ],
};
