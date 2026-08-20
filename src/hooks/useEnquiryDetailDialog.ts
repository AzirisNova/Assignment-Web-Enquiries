import { useEffect, useRef, useState } from "react";
import { getEnquiryDetail, updateEnquiryStatus } from "../services/enquiryService";
import type { Enquiry, EnquiryStatus } from "../types/enquiry";

export function useEnquiryDetailDialog(
    onError: (message: string) => void,
    onStatusChange: (id: string, status: EnquiryStatus) => void,
) {
    const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
    const [dialogError, setDialogError] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const dialogRef = useRef<HTMLDialogElement>(null);
    const lastFocusedTrigger = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (isDialogOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isDialogOpen && dialog.open) {
            dialog.close();
        }
    }, [isDialogOpen]);

    function openDetail(id: string, triggerEl: HTMLButtonElement) {
        try {
            const enquiry = getEnquiryDetail(id);
            lastFocusedTrigger.current = triggerEl;
            setSelectedEnquiry(enquiry);
            setDialogError(null);
            setIsDialogOpen(true);
        } catch (err) {
            onError(err instanceof Error ? err.message : String(err));
        }
    }

    function closeDetail() {
        setIsDialogOpen(false);
        lastFocusedTrigger.current?.focus();
    }

    function changeStatus(status: EnquiryStatus) {
        if (!selectedEnquiry) return;
        try {
            const updated = updateEnquiryStatus(selectedEnquiry.id, status);
            setSelectedEnquiry(updated);
            onStatusChange(updated.id, updated.status);
        } catch (err) {
            onError(err instanceof Error ? err.message : String(err));
        }
    }

    return {
        dialogRef,
        selectedEnquiry,
        dialogError,
        openDetail,
        closeDetail,
        changeStatus,
    };
}
