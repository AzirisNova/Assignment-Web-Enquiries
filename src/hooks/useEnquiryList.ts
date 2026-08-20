import { useMemo, useState } from "react";
import { getEnquiries } from "../services/enquiryService";
import type { Enquiry, EnquiryStatus, StatusFilter } from "../types/enquiry";

export function useEnquiryList() {
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
    const [results, setResults] = useState<Enquiry[]>(() => getEnquiries("All"));
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    function handleApplyFilter(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            const next = getEnquiries(statusFilter);
            setResults(next);
            setErrorMessage(null);
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : String(err));
        }
    }

    const resultMeta = useMemo(() => {
        if (errorMessage) return "";
        return `${results.length} enquiry${results.length === 1 ? "" : "s"} found.`;
    }, [results, errorMessage]);

    function patchResultStatus(id: string, status: EnquiryStatus) {
        setResults((prev) => prev.map((enquiry) => (enquiry.id === id ? { ...enquiry, status } : enquiry)));
    }

    return {
        statusFilter,
        setStatusFilter,
        results,
        errorMessage,
        setErrorMessage,
        resultMeta,
        handleApplyFilter,
        patchResultStatus,
    };
}
