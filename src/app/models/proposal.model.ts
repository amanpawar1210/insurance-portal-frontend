import { PolicyType, ProposalStatus, PaymentFrequency, Gender, NomineeRel, Address, StageEntry } from './common.model';
export interface Proposal {
  _id: string; proposalNumber: string; quoteId?: { _id: string; quoteNumber: string } | null;
  holderName: string; email: string; phone: string; dob: string; gender: Gender;
  occupation?: string; annualIncome?: number; address?: Address;
  policyType: PolicyType; coverageAmount: number; premiumAmount: number;
  paymentFrequency: PaymentFrequency; startDate: string; endDate: string;
  nomineeName?: string; nomineeRelationship?: NomineeRel; nomineePhone?: string; nomineeDob?: string;
  medicalHistory?: string; status: ProposalStatus;
  reviewNotes?: string; rejectionReason?: string; reviewedBy?: string; reviewedAt?: string;
  agentNotes?: string; convertedToPolicyId?: string;
  stageHistory: StageEntry[]; createdAt: string; updatedAt: string;
}
