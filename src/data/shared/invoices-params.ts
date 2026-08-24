import type { ParamDef } from '../types';
import { visitQueryParams } from './patient-visits-params';

/** Every field an invoice can expose. */
export const invoiceFieldNames = [
  'invoiceNo',
  'invoiceDate',
  'invoiceTime',
  'invoiceDateTime',
  'fileNo',
  'cashAmount',
  'creditAmount',
  'lineCount',
  'items',
] as const;

/** Every field a single billed line can expose. */
export const invoiceItemFieldNames = [
  'serial',
  'serviceCode',
  'serviceName',
  'price',
  'discount',
  'paid',
  'rest',
  'clinicId',
  'clinicArabicName',
  'clinicEnglishName',
  'doctorId',
  'doctorArabicName',
  'doctorEnglishName',
  'visitNo',
  'lineDate',
  'lineDateTime',
  'approvalNo',
] as const;

/** Columns used by the worked example, kept in sync with the example response. */
export const exampleInvoiceColumns = [
  'invoiceNo',
  'invoiceDate',
  'cashAmount',
  'creditAmount',
  'lineCount',
  'items',
];

export const exampleInvoiceItemColumns = [
  'serviceCode',
  'serviceName',
  'price',
  'discount',
  'paid',
  'rest',
  'clinicEnglishName',
];

/**
 * The shared envelope, reworded for invoices, plus `itemColumns`, which shapes
 * each line inside the nested `items` array.
 */
export const invoiceQueryParams: ParamDef[] = [
  ...visitQueryParams.map((param) => {
    switch (param.name) {
      case 'sort':
        return {
          ...param,
          description:
            'Ordering rules for the invoices, applied in the order given (up to 5). Defaults to newest invoice first. Billed lines are always returned in the order they were added and are not affected by this.',
          example: [{ sortBy: 'invoiceDate', sortDirection: 'desc' }],
        };
      case 'sort[].sortBy':
        return {
          ...param,
          description:
            'Invoice field to sort on. Accepts any invoice field except lineCount and items, which are assembled after the query.',
          example: 'invoiceDate',
        };
      case 'pagination':
        return {
          ...param,
          description:
            'Page selection over the active invoices. Omit the whole object to get the first 20. Results are always ordered deterministically, so an invoice never appears on two pages.',
        };
      case 'pagination.getAll':
        return {
          ...param,
          description:
            'Return every invoice as a single page, ignoring pageNumber and pageSize. Defaults to false.',
        };
      case 'pagination.pageSize':
        return {
          ...param,
          description:
            'Invoices per page, maximum 500. 0 or omitted is treated as 20; a larger value returns 400. Each invoice carries its own billed lines, so large pages return proportionally more data.',
        };
      case 'columns':
        return {
          ...param,
          description:
            'Restricts each invoice to exactly these fields, in the order given. Include "items" to get the nested billed lines and omit it for invoice headers only; "lineCount" is returned either way. Omit columns entirely for all 9 fields.',
          example: exampleInvoiceColumns,
        };
      default:
        return param;
    }
  }),
  {
    name: 'itemColumns',
    in: 'body',
    type: 'array<string>',
    required: false,
    description:
      'Restricts each line inside items to exactly these fields, in the order given. Omit for all 17. Ignored when items is not among the selected columns.',
    example: exampleInvoiceItemColumns,
  },
];
