export const STATUSES = ["Applied" , "Interview" , "Offer" , "Rejected"] as const;
export type Status = (typeof STATUSES)[number];

// the filter buttons: every status plus All.

export const FILTERS = [ ...STATUSES , "All"] as const;
export type Filter = (typeof FILTERS)[number];

