import type { EndpointDef } from './types';

// The four ByID list endpoints are disabled for now. Their definition files are
// kept intact — uncomment the import and the array entry to restore one, and
// re-enable its route and handler in the backend.
import { jumumPatientInfoById } from './endpoints/jumum-patient-info-by-id';
import { jumumPatientInfoByFile } from './endpoints/jumum-patient-info-by-file';
import { jumumPatientInfoByMobile } from './endpoints/jumum-patient-info-by-mobile';
import { jumumPatientVisitsByFile } from './endpoints/jumum-patient-visits-by-file';
// import { jumumPatientVisitsById } from './endpoints/jumum-patient-visits-by-id';
import { jumumMedicalRecordsByFile } from './endpoints/jumum-medical-records-by-file';
// import { jumumMedicalRecordsById } from './endpoints/jumum-medical-records-by-id';
import { jumumLabReportsByFile } from './endpoints/jumum-lab-reports-by-file';
// import { jumumLabReportsById } from './endpoints/jumum-lab-reports-by-id';
import { jumumRadiologyReportsByFile } from './endpoints/jumum-radiology-reports-by-file';
// import { jumumRadiologyReportsById } from './endpoints/jumum-radiology-reports-by-id';
import { jumumInvoicesByFile } from './endpoints/jumum-invoices-by-file';
import { jumumPatientsByName } from './endpoints/jumum-patients-by-name';

export const endpoints: EndpointDef[] = [
  jumumPatientsByName,
  jumumPatientInfoById,
  jumumPatientInfoByFile,
  jumumPatientInfoByMobile,
  jumumPatientVisitsByFile,
  // jumumPatientVisitsById,
  jumumMedicalRecordsByFile,
  // jumumMedicalRecordsById,
  jumumLabReportsByFile,
  // jumumLabReportsById,
  jumumRadiologyReportsByFile,
  // jumumRadiologyReportsById,
  jumumInvoicesByFile,
];

export const endpointsById: Record<string, EndpointDef> = Object.fromEntries(
  endpoints.map((e) => [e.id, e])
);

export const endpointsByGroup = (groupId: string): EndpointDef[] =>
  endpoints.filter((e) => e.groupId === groupId);
