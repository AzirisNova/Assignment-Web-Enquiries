import type { StatusFilter } from "../types/enquiry";

interface FilterBarProps {
    statusFilter: StatusFilter;
    onStatusFilterChange: (status: StatusFilter) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    resultMeta: string;
}

export default function FilterBar({ statusFilter, onStatusFilterChange, onSubmit, resultMeta }: FilterBarProps) {
    return (
        <>
            <form
                className="mb-5.5 flex flex-wrap items-end gap-4 rounded-[10px] border border-border bg-surface px-5 py-4.5 max-sm:items-stretch"
                aria-describedby="filter-help"
                onSubmit={onSubmit}
            >
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="status-filter" className="text-[13px] font-semibold text-ink">
                        Filter by status
                    </label>
                    <select
                        id="status-filter"
                        name="status"
                        value={statusFilter}
                        onChange={(e) => onStatusFilterChange(e.target.value as StatusFilter)}
                        className="min-w-50 rounded-[7px] border border-border bg-surface px-3 py-2.25 font-body text-[14.5px] text-body focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                        <option value="All">All statuses</option>
                        <option value="New">New</option>
                        <option value="In progress">In progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="rounded-[7px] border border-transparent bg-accent px-4.5 py-2.5 font-body text-[14.5px] font-semibold text-white hover:bg-accent-dark focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                    Apply filter
                </button>
            </form>
            <p id="filter-help" className="mb-3 text-[13px] text-muted" role="status" aria-live="polite">
                {resultMeta}
            </p>
        </>
    );
}
