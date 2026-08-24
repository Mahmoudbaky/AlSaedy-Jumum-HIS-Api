import type { ResponseFieldDef } from '../types';

/**
 * The Jumum PatientInfo endpoints return the demographic record only — visit,
 * clinical and billing history each have their own Jumum endpoint — so they do
 * not share the Makkah response shape.
 */
export const jumumPatientInfoResponseFields: ResponseFieldDef[] = [
  { name: 'success', type: 'boolean', description: 'Whether the request succeeded.' },
  { name: 'message', type: 'string', description: 'Human-readable result message.' },
  {
    name: 'timestamp',
    type: 'string · datetime',
    description: 'ISO 8601 timestamp of the response.',
  },
  {
    name: 'data.personalInfo.fileNo',
    type: 'number',
    description: 'Facility-issued patient file number.',
  },
  {
    name: 'data.personalInfo.ID/EkamaNo',
    type: 'string',
    description: 'National ID or Ekama number on file.',
  },
  { name: 'data.personalInfo.arabicName', type: 'string', description: 'Full name in Arabic.' },
  { name: 'data.personalInfo.englishName', type: 'string', description: 'Full name in English.' },
  {
    name: 'data.personalInfo.gender',
    type: 'string',
    description: '"male" or "female"; null when unrecorded.',
  },
  {
    name: 'data.personalInfo.birthDate',
    type: 'string · date',
    description: 'Date of birth, YYYY-MM-DD.',
  },
  {
    name: 'data.personalInfo.registrationDate',
    type: 'string · date',
    description: 'Date the patient file was opened, YYYY-MM-DD.',
  },
  { name: 'data.personalInfo.address', type: 'string', description: 'Address as recorded.' },
  { name: 'data.personalInfo.mobileNo', type: 'string', description: 'Mobile phone number.' },
  {
    name: 'data.personalInfo.nationality',
    type: 'string',
    description: 'Nationality in English, e.g. "Saudi".',
  },
  {
    name: 'data.personalInfo.maritalStatus',
    type: 'string',
    description:
      'One of Single/UnMarried, Married, Divorced or Widowed. Held on the patient\'s extra record, which is not filled in for every patient, so this is frequently null.',
  },
  {
    name: 'data.personalInfo.religion',
    type: 'string',
    description:
      'Muslim, Non-Muslim or Unspecified. Held on the same extra record as maritalStatus and likewise frequently null.',
  },
  {
    name: 'data.personalInfo.patientClass',
    type: 'object',
    description:
      'How the patient is dealt with financially — cash, a discount scheme, an insurance contract, or no file. Always present.',
  },
  {
    name: 'data.personalInfo.patientClass.code',
    type: 'number',
    description: 'Class code: 1 cash, 2 discount scheme, 3 insurance contract, 4 no file.',
  },
  {
    name: 'data.personalInfo.patientClass.name',
    type: 'string',
    description: 'Class label as stored, in Arabic — the only label the table holds.',
  },
  {
    name: 'data.personalInfo.discountType',
    type: 'object',
    description:
      'The discount scheme on the file, e.g. an ALSady card tier. Null unless the patient is on one, which is the case for most patients.',
  },
  {
    name: 'data.personalInfo.discountType.code',
    type: 'number',
    description: 'Discount scheme code.',
  },
  {
    name: 'data.personalInfo.discountType.arabicName',
    type: 'string',
    description: 'Scheme name in Arabic.',
  },
  {
    name: 'data.personalInfo.discountType.englishName',
    type: 'string',
    description: 'Scheme name in English, e.g. "ALSady Card Class A".',
  },
  {
    name: 'data.personalInfo.discountType.consultationDiscount',
    type: 'number',
    description: 'Percentage discount on consultations.',
  },
  {
    name: 'data.personalInfo.discountType.procedureDiscount',
    type: 'number',
    description: 'Percentage discount on procedures.',
  },
  {
    name: 'data.personalInfo.discountType.drugDiscount',
    type: 'number',
    description: 'Percentage discount on drugs.',
  },
  {
    name: 'data.personalInfo.discountType.packageDiscount',
    type: 'number',
    description: 'Percentage discount on packages.',
  },
  {
    name: 'data.personalInfo.discountType.isActive',
    type: 'boolean',
    description: 'Whether the scheme is still active.',
  },
  {
    name: 'data.personalInfo.company',
    type: 'object',
    description:
      'The insurance contract on the file. Null unless the patient is under one.',
  },
  {
    name: 'data.personalInfo.company.code',
    type: 'number',
    description: 'Contract code held on the patient file.',
  },
  {
    name: 'data.personalInfo.company.planArabicName',
    type: 'string',
    description: 'Plan (class) name in Arabic, e.g. "كلاس VIP".',
  },
  {
    name: 'data.personalInfo.company.planEnglishName',
    type: 'string',
    description: 'Plan (class) name in English where recorded, e.g. "Class VIP".',
  },
  {
    name: 'data.personalInfo.company.insuranceCompanyArabicName',
    type: 'string',
    description: 'Insurer name in Arabic.',
  },
  {
    name: 'data.personalInfo.company.insuranceCompanyEnglishName',
    type: 'string',
    description: 'Insurer name in English, e.g. "Bupa" or "Tawuniya NCCI".',
  },
  {
    name: 'data.personalInfo.company.groupCode',
    type: 'number',
    description: 'Insurer group code the plan belongs to.',
  },
  {
    name: 'data.personalInfo.company.subGroupCode',
    type: 'number',
    description: 'Sub-group code within the insurer.',
  },
  {
    name: 'data.personalInfo.company.contractNo',
    type: 'string',
    description: 'Policy or membership number on the contract.',
  },
  {
    name: 'data.personalInfo.company.contractDate',
    type: 'string · date',
    description: 'Date the contract started, YYYY-MM-DD.',
  },
  {
    name: 'data.personalInfo.company.contractExpiry',
    type: 'string · date',
    description: 'Date the contract expires, YYYY-MM-DD.',
  },
  {
    name: 'data.personalInfo.company.consultationDiscount',
    type: 'number',
    description: 'Percentage the contract covers on consultations.',
  },
  {
    name: 'data.personalInfo.company.procedureDiscount',
    type: 'number',
    description: 'Percentage the contract covers on procedures.',
  },
  {
    name: 'data.personalInfo.company.drugDiscount',
    type: 'number',
    description: 'Percentage the contract covers on drugs.',
  },
  {
    name: 'data.personalInfo.company.packageDiscount',
    type: 'number',
    description: 'Percentage the contract covers on packages.',
  },
  {
    name: 'data.personalInfo.company.isActive',
    type: 'boolean',
    description: 'Whether the contract is still active.',
  },
];
