export type EnquiryStatus = "New" | "In progress" | "Resolved" | "Cancelled";
export type StatusFilter = "All" | EnquiryStatus;

export interface Enquiry {
    id: string;
    receivedAt: string;
    status: EnquiryStatus;
    subject: string;
    customerName: string;
}
