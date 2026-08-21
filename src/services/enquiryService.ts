import { enquiryRepository } from "./enquiryRepository";
import type { Enquiry, EnquiryStatus, StatusFilter } from "../types/enquiry";

const ALLOWED_STATUSES: EnquiryStatus[] = ["New", "In progress", "Resolved", "Cancelled"];

function validateStatus(status: StatusFilter): void {
    if (status === "All") return;
    if (!ALLOWED_STATUSES.includes(status)) {
        throw new Error(`"${status}" is not a valid enquiry status. Choose New, In progress, Resolved or Cancelled.`);
    }
}

function sortByDateDescending(list: Enquiry[]): Enquiry[] {
    return [...list].sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());
}

function filterByStatus(status: StatusFilter): Enquiry[] {
    validateStatus(status);
    const matches = status === "All" ? enquiryRepository.findAll() : enquiryRepository.findByStatus(status);
    return sortByDateDescending(matches);
}

export function getEnquiries(status: StatusFilter): Enquiry[] {
    return filterByStatus(status);
}

export function getEnquiryDetail(id: string): Enquiry {
    const enquiry = enquiryRepository.findById(id);
    if (!enquiry) {
        throw new Error("That enquiry could not be found. It may have been removed.");
    }
    return enquiry;
}

export function updateEnquiryStatus(id: string, status: EnquiryStatus): Enquiry {
    validateStatus(status);
    const updated = enquiryRepository.updateStatus(id, status);
    if (!updated) {
        throw new Error("That enquiry could not be found. It may have been removed.");
    }
    return updated;
}
