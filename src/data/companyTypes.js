// Complete mapping of company type codes used in CIN (positions 13-15).
// Cross-checked against MCA / Companies Act 2013 classifications.

export const COMPANY_TYPES = {
  PLC: { short: 'Public Limited',            full: 'Public Limited Company' },
  PTC: { short: 'Private Limited',           full: 'Private Limited Company' },
  OPC: { short: 'One Person Company',        full: 'One Person Company' },
  NPL: { short: 'Not-for-Profit (Sec 8)',    full: 'Not-for-Profit License Company (Section 8)' },
  FTC: { short: 'Foreign Company',           full: 'Foreign Company Subsidiary (Private)' },
  FLC: { short: 'Financial Lease (Public)',   full: 'Financial Lease Company (Public)' },
  GOI: { short: 'Govt. of India',            full: 'Government of India Company' },
  SGC: { short: 'State Govt. Company',       full: 'State Government Company' },
  GAP: { short: 'Guarantee (Public)',         full: 'Company Limited by Guarantee (Public)' },
  GAT: { short: 'Guarantee (Private)',        full: 'Company Limited by Guarantee (Private)' },
  ULL: { short: 'Unlimited (Public)',         full: 'Unlimited Liability Company (Public)' },
  ULT: { short: 'Unlimited (Private)',        full: 'Unlimited Liability Company (Private)' },
};
