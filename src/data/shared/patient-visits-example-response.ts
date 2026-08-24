/**
 * Worked example for both visit endpoints. The item keys mirror `exampleColumns`
 * in patient-visits-params.ts — keep the two in sync so the sample request and
 * sample response stay consistent.
 */
export const patientVisitsExampleResponse = {
  success: true,
  message: 'Patient visits retrieved successfully',
  timestamp: '2026-06-12T18:00:00.000Z',
  data: {
    fileNo: 100245,
    items: [
      {
        visitSerial: 98231,
        visitDate: '2026-05-10',
        visitTime: '09:16:01',
        clinicEnglishName: 'Internal Medicine',
        doctorEnglishName: 'Khalid Al-Otaibi',
        visitTypeName: 'Follow Up',
      },
      {
        visitSerial: 97844,
        visitDate: '2026-02-18',
        visitTime: '11:02:47',
        clinicEnglishName: 'Cardiology',
        doctorEnglishName: 'Sara Al-Zahrani',
        visitTypeName: 'New',
      },
    ],
    meta: {
      total: 42,
      getAll: false,
      pageNumber: 1,
      pageSize: 20,
      totalPages: 3,
      hasNext: true,
      hasPrev: false,
    },
  },
};
