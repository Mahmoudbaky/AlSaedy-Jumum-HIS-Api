/**
 * Worked example for both medical-record endpoints. The item keys mirror
 * `exampleMedicalRecordColumns` in medical-records-params.ts — keep the two in
 * sync so the sample request and sample response stay consistent.
 */
export const medicalRecordsExampleResponse = {
  success: true,
  message: 'Patient medical records retrieved successfully',
  timestamp: '2026-06-12T18:00:00.000Z',
  data: {
    fileNo: 100245,
    items: [
      {
        recordNo: 55012,
        recordDate: '2026-05-10',
        symptoms: 'Chest pain, shortness of breath',
        Diagnosis: 'Hypertensive heart disease',
        icd10Primary: 'I11.9',
        icd10PrimaryName: 'Hypertensive heart disease without heart failure',
        additionalIcd10s: [{ code: 'E86', name: 'Volume depletion', statusCode: 1 }],
        investigations: [
          {
            serial: 5808963,
            groupCode: 4,
            code: '487',
            name: 'Intra Venous Drip',
            cost: 60,
            remark: null,
            tooth: null,
            procedureCode: '92518-01-00',
            statusCode: 1,
          },
        ],
      },
      {
        recordNo: 54120,
        recordDate: '2026-02-18',
        symptoms: 'Sore throat, fever, nasal blockage',
        Diagnosis: 'Acute upper respiratory infection',
        icd10Primary: 'J06.9',
        icd10PrimaryName: 'Acute upper respiratory infection, unspecified',
        additionalIcd10s: [],
        investigations: [],
      },
    ],
    meta: {
      total: 37,
      getAll: false,
      pageNumber: 1,
      pageSize: 20,
      totalPages: 2,
      hasNext: true,
      hasPrev: false,
    },
  },
};
