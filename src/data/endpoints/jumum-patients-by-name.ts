import type { EndpointDef } from '../types';
import {
  examplePatientSearchColumns,
  patientSearchQueryParams,
} from '../shared/patients-by-name-params';
import { patientSearchResponseFields } from '../shared/patients-by-name-response-fields';
import { patientSearchExampleResponse } from '../shared/patients-by-name-example-response';

export const jumumPatientsByName: EndpointDef = {
  id: 'jumum-patients-by-name',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientsByName',
  name: 'PatientsByName',
  summary:
    'Jumum branch — search patient files by Arabic or English name and get back their file cards. Every word of the term must appear in the name, Arabic letter forms are folded so أ and ا match, and the fileNo returned is the key for every other endpoint.',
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
      name: 'name',
      in: 'body',
      type: 'string',
      required: true,
      description:
        'Full or partial name in Arabic or English, 2 to 60 characters. Words may be given in any order and each must appear somewhere in the name, so extra words narrow the search; up to 5 words are used. Arabic letter forms are folded before matching (أ إ آ as ا, ة as ه, ى as ي, ؤ as و, ئ as ي), so "احمد" and "أحمد" return the same patients. English names are stored as vowel-less transliterations, so "Mhmd" matches where "Mohamed" will not.',
      example: 'محمد احمد',
    },
    ...patientSearchQueryParams,
  ],
  exampleRequest: {
    name: 'محمد احمد',
    sort: [{ sortBy: 'arabicName', sortDirection: 'asc' }],
    pagination: { getAll: false, pageNumber: 1, pageSize: 20 },
    columns: examplePatientSearchColumns,
  },
  responseFields: patientSearchResponseFields,
  exampleResponse: patientSearchExampleResponse,
  errors: [
    { code: 400, slug: 'Term too short, unknown sort field, unknown column, or invalid pagination' },
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
  ],
};
