/**
 * Worked example for both lab-report endpoints. The report keys mirror
 * `exampleLabReportColumns` and the line keys `exampleLabResultColumns` in
 * lab-reports-params.ts — keep them in sync so the sample request and sample
 * response stay consistent.
 */
export const labReportsExampleResponse = {
  success: true,
  message: 'Patient laboratory reports retrieved successfully',
  timestamp: '2026-06-12T18:00:00.000Z',
  data: {
    fileNo: 100245,
    items: [
      {
        reportNo: 84512,
        reportDate: '2026-05-10',
        clinicEnglishName: 'Internal',
        doctorEnglishName: 'Khalid Al-Otaibi',
        resultCount: 16,
        results: [
          {
            order: 0,
            panelName: 'CBC',
            testName: null,
            result: null,
            unit: null,
            normalRange: null,
          },
          {
            order: 1,
            panelName: 'CBC',
            testName: 'Haemoglobin',
            result: '9.5',
            unit: 'g/dl',
            normalRange: 'Male:  13.5 -17.5',
          },
          {
            order: 2,
            panelName: 'CBC',
            testName: 'Red Cells Count',
            result: '4.65',
            unit: 'million/cmm',
            normalRange: 'Male: 4.5- 6.0',
          },
          {
            order: 7,
            panelName: 'CBC',
            testName: 'Total WBC count',
            result: '8.16',
            unit: 'Thousand/cumm',
            normalRange: '4.00 - 11.00',
          },
        ],
      },
      {
        reportNo: 84120,
        reportDate: '2026-02-18',
        clinicEnglishName: 'Dermatology & Ven.',
        doctorEnglishName: 'Sara Al-Zahrani',
        resultCount: 3,
        results: [
          {
            order: 1,
            panelName: 'Random Blood Sugar',
            testName: 'R.B.S',
            result: '112',
            unit: 'mg/dl',
            normalRange: '70 - 140',
          },
        ],
      },
    ],
    meta: {
      total: 25,
      getAll: false,
      pageNumber: 1,
      pageSize: 20,
      totalPages: 2,
      hasNext: true,
      hasPrev: false,
    },
  },
};
