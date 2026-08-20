import EnquiryDetailDialog from "./components/EnquiryDetailDialog";
import EnquiryList from "./components/EnquiryList";
import FilterBar from "./components/FilterBar";
import { useEnquiryDetailDialog } from "./hooks/useEnquiryDetailDialog";
import { useEnquiryList } from "./hooks/useEnquiryList";

export default function App() {
    const {
        statusFilter,
        setStatusFilter,
        results,
        errorMessage,
        setErrorMessage,
        resultMeta,
        handleApplyFilter,
        patchResultStatus,
    } = useEnquiryList();

    const { dialogRef, selectedEnquiry, dialogError, openDetail, closeDetail, changeStatus } = useEnquiryDetailDialog(
        setErrorMessage,
        patchResultStatus,
    );

    return (
        <div className="flex min-h-screen flex-col bg-bg font-body leading-relaxed text-body">
            <div className="mx-auto flex w-full max-w-220 flex-col px-6 pt-10 pb-20">
                <header className="mb-7 flex flex-col">
                    <p className="mb-1.5 font-data text-xs tracking-[0.08em] text-accent-dark uppercase">
                        Mantle Web Development
                    </p>
                    <h1 className="m-0 text-[28px] font-bold text-ink">Website Enquiries</h1>
                    <p className="mt-1.5 text-[14.5px] text-muted">
                        Filter incoming enquiries by status to find what needs a response.
                    </p>
                </header>

                <FilterBar
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    onSubmit={handleApplyFilter}
                    resultMeta={resultMeta}
                />

                <div id="results-region" className="flex flex-col">
                    <EnquiryList results={results} errorMessage={errorMessage} onViewDetails={openDetail} />
                </div>
            </div>

            <EnquiryDetailDialog
                dialogRef={dialogRef}
                selectedEnquiry={selectedEnquiry}
                dialogError={dialogError}
                onCancel={closeDetail}
                onClose={closeDetail}
                onStatusChange={changeStatus}
            />
        </div>
    );
}
