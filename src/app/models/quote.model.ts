import { PolicyType, QuoteStatus, PaymentFrequency, Gender, StageEntry } from './common.model';
export interface Quote {
  _id: string; quoteNumber: string; holderName: string; email: string; phone: string;
  dob: string; gender: Gender; occupation?: string;
  policyType: PolicyType; coverageAmount: number; estimatedPremium: number;
  paymentFrequency: PaymentFrequency; startDate: string; endDate: string; expiryDate?: string;
  status: QuoteStatus; notes?: string; convertedToProposalId?: string;
  stageHistory: StageEntry[]; createdAt: string; updatedAt: string;
}
