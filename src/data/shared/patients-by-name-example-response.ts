/**
 * Worked example for the name search. The item keys mirror
 * `examplePatientSearchColumns` in patients-by-name-params.ts — keep the two in
 * sync so the sample request and sample response stay consistent.
 */
export const patientSearchExampleResponse = {
  success: true,
  message: 'Patients retrieved successfully',
  timestamp: '2026-06-12T18:00:00.000Z',
  data: {
    items: [
      {
        fileNo: 100245,
        idNo: '1234567890',
        arabicName: 'محمد احمد عبدالله',
        englishName: 'Mhmd Ahmd Abdallh',
        gender: 'male',
        birthDate: '1985-03-20',
        mobileNo: '0501234567',
      },
      {
        fileNo: 118904,
        idNo: '1098765432',
        arabicName: 'محمد احمد الغامدي',
        englishName: 'Mhmd Ahmd Alghamde',
        gender: 'male',
        birthDate: '1990-11-02',
        mobileNo: '0559876543',
      },
    ],
    meta: {
      total: 6345,
      getAll: false,
      pageNumber: 1,
      pageSize: 20,
      totalPages: 318,
      hasNext: true,
      hasPrev: false,
    },
  },
};
