import type { RefObject } from "react";
import type { Enquiry, EnquiryStatus } from "../types/enquiry";
import { formatDate } from "../utils/enquiryFormatting";

const STATUS_OPTIONS: EnquiryStatus[] = ["New", "In progress", "Resolved", "Cancelled"];

interface EnquiryDetailDialogProps {
    dialogRef: RefObject<HTMLDialogElement | null>;
    selectedEnquiry: Enquiry | null;
    dialogError: string | null;
    onCancel: () => void;
    onClose: () => void;
    onStatusChange: (status: EnquiryStatus) => void;
}

export default function EnquiryDetailDialog({
    dialogRef,
    selectedEnquiry,
    dialogError,
    onCancel,
    onClose,
    onStatusChange,
}: EnquiryDetailDialogProps) {
    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="detail-heading"
            onCancel={onCancel}
            className="w-[90vw] max-w-115 rounded-xl border-none p-0 backdrop:bg-[rgba(15,23,42,0.45)] absolute top-0 right-0 mx-auto self-center"
        >
            <div className="flex flex-col p-6">
                <h2 id="detail-heading" className="m-0 mb-1 text-[19px] text-ink">
                    {selectedEnquiry?.subject ?? "Enquiry detail"}
                </h2>
                {dialogError ? (
                    <p
                        className="mt-4 rounded-[10px] border border-solid border-new-fg bg-new-bg px-5 py-7 text-left text-[14.5px] text-new-fg"
                        role="alert"
                    >
                        {dialogError}
                    </p>
                ) : (
                    <dl id="detail-body" className="mt-4.5 flex flex-col gap-2.5 text-sm">
                        <div className="flex gap-2.5">
                            <dt className="m-0 w-30 shrink-0 font-semibold text-muted">Enquiry ID</dt>
                            <dd className="m-0 font-data text-body">{selectedEnquiry?.id}</dd>
                        </div>
                        <div className="flex gap-2.5">
                            <dt className="m-0 w-30 shrink-0 font-semibold text-muted">Received</dt>
                            <dd className="m-0 font-data text-body">
                                {selectedEnquiry ? formatDate(selectedEnquiry.receivedAt) : ""}
                            </dd>
                        </div>
                        <div className="flex gap-2.5">
                            <dt className="m-0 w-30 shrink-0 font-semibold text-muted">
                                <label htmlFor="status-select">Status</label>
                            </dt>
                            <dd className="m-0 text-body">
                                {selectedEnquiry && (
                                    <select
                                        id="status-select"
                                        value={selectedEnquiry.status}
                                        onChange={(e) => onStatusChange(e.target.value as EnquiryStatus)}
                                        className="rounded-[7px] border border-border bg-surface px-2.5 py-1.25 font-body text-[13.5px] text-body focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-focus"
                                    >
                                        {STATUS_OPTIONS.map((status) => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            </dd>
                        </div>
                        <div className="flex gap-2.5">
                            <dt className="m-0 w-30 shrink-0 font-semibold text-muted">Customer</dt>
                            <dd className="m-0 text-body">{selectedEnquiry?.customerName}</dd>
                        </div>
                    </dl>
                )}
                <div className="mt-5.5 flex justify-end">
                    <button
                        type="button"
                        className="rounded-[7px] border border-border bg-transparent px-3 py-1.75 font-body text-[13.5px] font-semibold text-accent-dark hover:bg-[#eef3f3] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-focus"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>
            </div>
        </dialog>
    );
}
