import type { Enquiry } from "../types/enquiry";
import { formatDate, statusBadgeClass } from "../utils/enquiryFormatting";

interface EnquiryListProps {
    results: Enquiry[];
    errorMessage: string | null;
    onViewDetails: (id: string, triggerEl: HTMLButtonElement) => void;
}

export default function EnquiryList({ results, errorMessage, onViewDetails }: EnquiryListProps) {
    if (errorMessage) {
        return (
            <div
                className="rounded-[10px] border border-solid border-new-fg bg-new-bg px-5 py-7 text-left text-[14.5px] text-new-fg"
                role="alert"
            >
                {errorMessage}
            </div>
        );
    }

    if (results.length === 0) {
        return (
            <div className="rounded-[10px] border border-dashed border-border bg-surface px-5 py-7 text-center text-[14.5px] text-muted">
                No enquiries match this status. Try a different filter.
            </div>
        );
    }

    return (
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {results.map((enquiry) => (
                <li
                    className="flex flex-wrap items-center gap-4 rounded-[10px] border border-border bg-surface px-4 py-3.5 max-sm:flex-col max-sm:items-stretch"
                    key={enquiry.id}
                >
                    <span className="whitespace-nowrap rounded-md bg-[#eef2f3] px-2 py-1 font-data text-[13px] text-ink">
                        {enquiry.id}
                    </span>
                    <span className="flex min-w-40 flex-1 flex-col">
                        <span className="text-[15px] font-semibold text-ink">{enquiry.subject}</span>
                        <span className="mt-0.75 font-data text-[12.5px] text-muted">
                            {formatDate(enquiry.receivedAt)}
                        </span>
                    </span>
                    <span className={statusBadgeClass(enquiry.status)}>{enquiry.status}</span>
                    <button
                        type="button"
                        className="rounded-[7px] border border-border bg-transparent px-3 py-1.75 font-body text-[13.5px] font-semibold text-accent-dark hover:bg-[#eef3f3] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-focus"
                        onClick={(e) => onViewDetails(enquiry.id, e.currentTarget)}
                    >
                        View details
                    </button>
                </li>
            ))}
        </ul>
    );
}
