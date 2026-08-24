import type { EndpointDef } from '../types';
import { jumumPatientInfoResponseFields } from '../shared/jumum-patient-info-response-fields';
import { jumumPatientInfoExampleResponse } from '../shared/jumum-patient-info-example-response';

export const jumumPatientInfoById: EndpointDef = {
  id: 'jumum-patient-info-by-id',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientInfoByID',
  name: 'PatientInfoByID',
  summary:
    "Jumum branch — retrieve a patient's demographic record using the National ID or Ekama number. Returns personal details only; visit, clinical, laboratory and radiology history each have their own Jumum endpoint.",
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
  ],
  responseFields: jumumPatientInfoResponseFields,
  exampleResponse: jumumPatientInfoExampleResponse,
  errors: [
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
    { code: 404, slug: 'Patient not found' },
  ],
};
