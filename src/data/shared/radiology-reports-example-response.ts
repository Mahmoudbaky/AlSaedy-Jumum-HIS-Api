/**
 * Worked example for both radiology endpoints. The item keys mirror
 * `exampleRadReportColumns` in radiology-reports-params.ts — keep the two in
 * sync so the sample request and sample response stay consistent.
 */
export const radReportsExampleResponse = {
  success: true,
  message: 'Patient radiology reports retrieved successfully',
  timestamp: '2026-06-12T18:00:00.000Z',
  data: {
    fileNo: 100245,
    items: [
      {
        reportNo: 68120,
        reportDate: '2026-05-10',
        itemName: 'Chest Xray P.A.',
        diagnose: 'Cough, fever',
        reportText:
          'Both lung fields are clear. Normal cardiac size and mediastinal outline. Both costophrenic angles are free.',
        doctorEnglishName: 'Khalid Al-Otaibi',
      },
      {
        reportNo: 67433,
        reportDate: '2026-02-18',
        itemName: 'Abdomen Sonar',
        diagnose: 'Right upper quadrant pain',
        reportText:
          'Liver is average size, showing hyperechoic texture. No sizable focal lesions or dilated biliary radicles. Gall bladder is distended with no calculi.',
        doctorEnglishName: 'Sara Al-Zahrani',
      },
    ],
    meta: {
      total: 12,
      getAll: false,
      pageNumber: 1,
      pageSize: 20,
      totalPages: 1,
      hasNext: false,
      hasPrev: false,
    },
  },
};
