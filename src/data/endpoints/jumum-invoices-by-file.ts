import type { EndpointDef } from '../types';
import {
  exampleInvoiceColumns,
  exampleInvoiceItemColumns,
  invoiceQueryParams,
} from '../shared/invoices-params';
import { invoicesResponseFields } from '../shared/invoices-response-fields';
import { invoicesExampleResponse } from '../shared/invoices-example-response';

export const jumumInvoicesByFile: EndpointDef = {
  id: 'jumum-invoices-by-file',
  groupId: 'jumum-patient-information',
  method: 'POST',
  path: '/jumum/PatientInvoicesByFile',
  name: 'PatientInvoicesByFile',
  summary:
    "Jumum branch — retrieve a patient's active invoices by file number, newest first, each with its billed lines nested underneath. Cancelled invoices and lines are excluded. Paginated and sortable over the invoices, with separate column selection for the invoice and for each line.",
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
    ...invoiceQueryParams,
  ],
  exampleRequest: {
    fileNo: 100245,
    sort: [{ sortBy: 'invoiceDate', sortDirection: 'desc' }],
    pagination: { getAll: false, pageNumber: 1, pageSize: 20 },
    columns: exampleInvoiceColumns,
    itemColumns: exampleInvoiceItemColumns,
  },
  responseFields: invoicesResponseFields,
  exampleResponse: invoicesExampleResponse,
  errors: [
    { code: 400, slug: 'Unknown sort field, unknown column, or invalid pagination' },
    { code: 401, slug: 'Missing or invalid API key' },
    { code: 403, slug: 'IP not whitelisted' },
    { code: 404, slug: 'Patient not found' },
  ],
};
