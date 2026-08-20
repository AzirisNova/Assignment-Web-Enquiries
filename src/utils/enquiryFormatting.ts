import type { EnquiryStatus } from "../types/enquiry";

export function formatDate(isoString: string): string {
    const d = new Date(isoString);
    return (
        d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
        " " +
        d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    );
}

const STATUS_BADGE_COLORS: Record<EnquiryStatus, string> = {
    New: "bg-new-bg text-new-fg",
    "In progress": "bg-progress-bg text-progress-fg",
    Resolved: "bg-resolved-bg text-resolved-fg",
    Cancelled: "bg-cancelled-bg text-cancelled-fg",
};

export function statusBadgeClass(status: EnquiryStatus): string {
    return `inline-flex items-center text-[12.5px] font-bold px-2.5 py-[5px] rounded-full whitespace-nowrap ${STATUS_BADGE_COLORS[status]}`;
}
