import type { ResponseFieldDef } from '../types';

/** One row per invoice field, so consumers know exactly what `columns` accepts. */
const invoiceItemFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].invoiceNo',
    type: 'number',
    description: 'Unique invoice number. Stable identifier for the invoice.',
  },
  {
    name: 'data.items[].invoiceDate',
    type: 'string · date',
    description: 'Invoice date, YYYY-MM-DD.',
  },
  { name: 'data.items[].invoiceTime', type: 'string · time', description: 'Invoice time, HH:mm:ss.' },
  {
    name: 'data.items[].invoiceDateTime',
    type: 'string · datetime',
    description: 'Full ISO 8601 timestamp of the invoice.',
  },
  { name: 'data.items[].fileNo', type: 'number', description: 'Patient file number.' },
  {
    name: 'data.items[].cashAmount',
    type: 'number',
    description: 'Amount settled in cash on this invoice.',
  },
  {
    name: 'data.items[].creditAmount',
    type: 'number',
    description: 'Amount carried on credit, typically covered by the insurer.',
  },
  {
    name: 'data.items[].lineCount',
    type: 'number',
    description: 'Number of billed lines, returned whether or not items is selected.',
  },
  {
    name: 'data.items[].items',
    type: 'array',
    description:
      'The billed lines, in the order they were added to the invoice. Shaped by itemColumns; omit "items" from columns to get invoice headers only.',
  },
];

/** One row per line field, for `itemColumns`. */
const lineFields: ResponseFieldDef[] = [
  {
    name: 'data.items[].items[].serial',
    type: 'number',
    description: 'Unique identifier of this billed line.',
  },
  {
    name: 'data.items[].items[].serviceCode',
    type: 'number',
    description: 'Code of the service or item billed.',
  },
  {
    name: 'data.items[].items[].serviceName',
    type: 'string',
    description: 'Name of the service or item as billed.',
  },
  {
    name: 'data.items[].items[].price',
    type: 'number',
    description: 'List price of the line before discount.',
  },
  {
    name: 'data.items[].items[].discount',
    type: 'number',
    description: 'Discount applied to the line.',
  },
  {
    name: 'data.items[].items[].paid',
    type: 'number',
    description: 'Amount the patient paid on the line.',
  },
  {
    name: 'data.items[].items[].rest',
    type: 'number',
    description: 'Amount outstanding on the line, typically the insurer share.',
  },
  {
    name: 'data.items[].items[].clinicId',
    type: 'number',
    description: 'Clinic the line was billed under.',
  },
  {
    name: 'data.items[].items[].clinicArabicName',
    type: 'string',
    description: 'Clinic name in Arabic.',
  },
  {
    name: 'data.items[].items[].clinicEnglishName',
    type: 'string',
    description: 'Clinic name in English.',
  },
  {
    name: 'data.items[].items[].doctorId',
    type: 'number',
    description: 'Doctor the line was billed under.',
  },
  {
    name: 'data.items[].items[].doctorArabicName',
    type: 'string',
    description: 'Doctor name in Arabic.',
  },
  {
    name: 'data.items[].items[].doctorEnglishName',
    type: 'string',
    description: 'Doctor name in English.',
  },
  {
    name: 'data.items[].items[].visitNo',
    type: 'number',
    description:
      'Visit the line was billed against. Matches visitSerial from the PatientVisits endpoint.',
  },
  {
    name: 'data.items[].items[].lineDate',
    type: 'string · date',
    description: 'Date the line was billed, YYYY-MM-DD.',
  },
  {
    name: 'data.items[].items[].lineDateTime',
    type: 'string · datetime',
    description: 'Full ISO 8601 timestamp of the line.',
  },
  {
    name: 'data.items[].items[].approvalNo',
    type: 'string',
    description: 'Insurance approval reference recorded on the line, where there is one.',
  },
];

export const invoicesResponseFields: ResponseFieldDef[] = [
  { name: 'success', type: 'boolean', description: 'Whether the request succeeded.' },
  { name: 'message', type: 'string', description: 'Human-readable result message.' },
  {
    name: 'timestamp',
    type: 'string · datetime',
    description: 'ISO 8601 timestamp of the response.',
  },
  { name: 'data.fileNo', type: 'number', description: 'File number the invoices belong to.' },
  {
    name: 'data.items',
    type: 'array',
    description:
      'One object per active invoice, newest first by default — cancelled invoices are not returned. Each contains exactly the fields named in columns, in that order, or all 9 fields when columns is omitted.',
  },
  ...invoiceItemFields,
  ...lineFields,
  { name: 'data.meta.total', type: 'number', description: 'Total active invoices for the patient.' },
  {
    name: 'data.meta.getAll',
    type: 'boolean',
    description: 'Whether the whole result set was returned as one page.',
  },
  { name: 'data.meta.pageNumber', type: 'number', description: 'Page returned (one-based).' },
  {
    name: 'data.meta.pageSize',
    type: 'number',
    description: 'Invoices per page. Equals `total` when `getAll` is true.',
  },
  { name: 'data.meta.totalPages', type: 'number', description: 'Number of pages available.' },
  { name: 'data.meta.hasNext', type: 'boolean', description: 'Whether a following page exists.' },
  { name: 'data.meta.hasPrev', type: 'boolean', description: 'Whether a preceding page exists.' },
];
