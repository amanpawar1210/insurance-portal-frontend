import { PolicyType, PolicyStatus, PaymentFrequency, Gender, NomineeRel, Address, StageEntry } from './common.model';
export interface Policy {
  _id: string; policyNumber: string; holderName: string; email: string; phone: string;
  dob: string; gender?: Gender; occupation?: string; annualIncome?: number; address?: Address;
  policyType: PolicyType; coverageAmount?: number; premiumAmount: number;
  paymentFrequency?: PaymentFrequency; startDate: string; endDate: string; status: PolicyStatus;
  nomineeName?: string; nomineeRelationship?: NomineeRel; nomineePhone?: string; nomineeDob?: string;
  medicalHistory?: string; agentNotes?: string; internalNotes?: string;
  proposalRef?: { _id: string; proposalNumber: string } | null;
  quoteRef?: { _id: string; quoteNumber: string } | null;
  stageHistory?: StageEntry[]; createdAt: string; updatedAt: string;
}
