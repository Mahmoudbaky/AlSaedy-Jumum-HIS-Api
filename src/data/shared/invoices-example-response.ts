/**
 * Worked example for the invoices endpoint. The invoice keys mirror
 * `exampleInvoiceColumns` and the line keys `exampleInvoiceItemColumns` in
 * invoices-params.ts — keep them in sync so the sample request and sample
 * response stay consistent.
 */
export const invoicesExampleResponse = {
  success: true,
  message: 'Patient invoices retrieved successfully',
  timestamp: '2026-06-12T18:00:00.000Z',
  data: {
    fileNo: 100245,
    items: [
      {
        invoiceNo: 3190327,
        invoiceDate: '2026-05-10',
        cashAmount: 13.2,
        creditAmount: 0,
        lineCount: 2,
        items: [
          {
            serviceCode: 4,
            serviceName: 'Consultation - E.N.T',
            price: 120,
            discount: 54,
            paid: 13.2,
            rest: 52.8,
            clinicEnglishName: 'E.N.T',
          },
          {
            serviceCode: 410,
            serviceName: 'ECG',
            price: 80,
            discount: 10,
            paid: 70,
            rest: 0,
            clinicEnglishName: 'Cardiology Clinic',
          },
        ],
      },
      {
        invoiceNo: 3187258,
        invoiceDate: '2026-02-18',
        cashAmount: 0,
        creditAmount: 240,
        lineCount: 1,
        items: [
          {
            serviceCode: 205,
            serviceName: 'Prolactin',
            price: 240,
            discount: 0,
            paid: 0,
            rest: 240,
            clinicEnglishName: 'Internal',
          },
        ],
      },
    ],
    meta: {
      total: 13,
      getAll: false,
      pageNumber: 1,
      pageSize: 20,
      totalPages: 1,
      hasNext: false,
      hasPrev: false,
    },
  },
};
