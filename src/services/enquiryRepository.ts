import { enquiriesData } from "../data/enquiries";
import type { Enquiry, EnquiryStatus } from "../types/enquiry";

export const enquiryRepository = {
    findAll(): Enquiry[] {
        return [...enquiriesData];
    },
    findByStatus(status: EnquiryStatus): Enquiry[] {
        return enquiriesData.filter((enquiry) => enquiry.status === status);
    },
    findById(id: string): Enquiry | null {
        return enquiriesData.find((enquiry) => enquiry.id === id) ?? null;
    },
    updateStatus(id: string, status: EnquiryStatus): Enquiry | null {
        const index = enquiriesData.findIndex((enquiry) => enquiry.id === id);
        if (index === -1) return null;
        const updated = { ...enquiriesData[index], status };
        enquiriesData[index] = updated;
        return updated;
    },
};
