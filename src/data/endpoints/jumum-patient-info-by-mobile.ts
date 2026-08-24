import type { EndpointDef } from '../types';
import { jumumPatientInfoResponseFields } from '../shared/jumum-patient-info-response-fields';
import { jumumPatientInfoExampleResponse } from '../shared/jumum-patient-info-example-response';

export const jumumPatientInfoByMobile: EndpointDef = {
  id: 'jumum-patient-info-by-mobile',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientInfoByMobile',
  name: 'PatientInfoByMobile',
  summary:
    "Jumum branch — retrieve a patient's demographic record by registered mobile number. Returns personal details only; where several patients share a household number the first match is returned.",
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
      name: 'mobileNo',
      in: 'body',
      type: 'string',
      required: true,
      description: 'Patient mobile phone number.',
      example: '0501234567',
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
