import type {Status} from "./statuses";

// one colour set per status , used everywhere (badge , summary , filters , card edge).

export const STATUS_COLORS : Record<Status , {solid : string ; background: string ; text: string}> = {
    Applied:   { solid: "#3B82F6", background: "#DBEAFE", text: "#1E40AF" },
    Interview: { solid: "#F59E0B", background: "#FEF3C7", text: "#92400E" },
    Offer:     { solid: "#22C55E", background: "#DCFCE7", text: "#166534" },
    Rejected:  { solid: "#EF4444", background: "#FEE2E2", text: "#991B1B" },
}

