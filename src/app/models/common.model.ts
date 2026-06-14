export type PolicyType = 'Travel Insurance'|'Health Insurance'|'Motor Insurance'|'Home Insurance'|'Life Insurance'|'Business Insurance';
export type PolicyStatus = 'Active'|'Pending'|'Expired'|'Cancelled';
export type QuoteStatus  = 'Draft'|'Sent'|'Accepted'|'Rejected'|'Expired'|'Converted';
export type ProposalStatus = 'Draft'|'Submitted'|'Under Review'|'Approved'|'Rejected'|'Converted to Policy';
export type PaymentFrequency = 'Monthly'|'Quarterly'|'Semi-Annual'|'Annual';
export type Gender = 'Male'|'Female'|'Other';
export type NomineeRel = 'Spouse'|'Child'|'Parent'|'Sibling'|'Other';
export interface Address { street?: string; city?: string; state?: string; pinCode?: string; }
export interface StageEntry { status: string; note?: string; changedBy?: { _id: string; name: string }; changedAt: string; }
export interface Pagination { total: number; page: number; limit: number; pages: number; }
export interface ApiResponse<T=unknown> { success: boolean; message?: string; data?: T; }
export const POLICY_TYPES: PolicyType[] = ['Travel Insurance','Health Insurance','Motor Insurance','Home Insurance','Life Insurance','Business Insurance'];
export const POLICY_STATUSES: PolicyStatus[] = ['Active','Pending','Expired','Cancelled'];
export const QUOTE_STATUSES:  QuoteStatus[]  = ['Draft','Sent','Accepted','Rejected','Expired','Converted'];
export const PROPOSAL_STATUSES: ProposalStatus[] = ['Draft','Submitted','Under Review','Approved','Rejected','Converted to Policy'];
export const PAYMENT_FREQS: PaymentFrequency[] = ['Monthly','Quarterly','Semi-Annual','Annual'];
export const GENDERS: Gender[] = ['Male','Female','Other'];
export const NOMINEE_RELS: NomineeRel[] = ['Spouse','Child','Parent','Sibling','Other'];
export const INDIAN_STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','NCT of Delhi','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'];
