import React from "react";
import {Link, useNavigate} from "react-router-dom";
import {Button} from "@/src/components/ui/button";
import {Checkbox} from "@/src/components/ui/checkbox";
import {Input} from "@/src/components/ui/input";
import {PaginationControls} from "@/src/components/ui/pagination";
import {ConfirmDialog, RuleList} from "@/src/components/Blocks";
import {TableSkeleton} from "@/src/components/Skeleton";
import {label, local} from "@/src/helpers/local";
import {ajax} from "@/src/helpers/request";
import {toast} from "@/src/helpers/toast";

interface ByOn {
    by: string;
    on: string;
}

interface Row {
    id: number;
    title: string;
    filters: number;
    created: ByOn;
    modified: ByOn;
}

interface Refused {
    id: number;
    title: string;
    used_by: Array<{ id: number; title: string }>;
}

const LIMIT = 10;
const HEAD = "wdr-rbbt-text-[11px] wdr-rbbt-font-semibold wdr-rbbt-uppercase wdr-rbbt-tracking-[0.04em] wdr-rbbt-leading-[14px] wdr-rbbt-text-fg-help";
// Title 8 · Filters 2 · Created 6 · Modified 6 · Action 2 (24-column grid, as the rules list)
const GRID = "wdr-rbbt-grid wdr-rbbt-grid-cols-[repeat(24,minmax(0,1fr))] wdr-rbbt-items-center wdr-rbbt-gap-3 wdr-rbbt-px-4";
const ICON_BUTTON = "wdr-rbbt-flex wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-rounded-row wdr-rbbt-border wdr-rbbt-border-border-soft wdr-rbbt-bg-surface hover:wdr-rbbt-bg-subtle";

/** "By: name, On: date" (v2's Created / Modified cells); empty when the row has none. */
const byOn = (value: ByOn) => value.by || value.on ? label("by_on", value.by, value.on) : "";

/** The collection list: search, sort, pagination, delete one or many (a collection rules use is refused with their list). */
const Collections = () => {
    const navigate = useNavigate();
    const [rows, setRows] = React.useState<Row[]>([]);
    const [total, setTotal] = React.useState(0);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState("");
    const [query, setQuery] = React.useState("");
    const [sort, setSort] = React.useState({by: "id", order: "desc"});
    const [page, setPage] = React.useState(1);
    const [selected, setSelected] = React.useState<number[]>([]);
    const [pendingDelete, setPendingDelete] = React.useState<number[] | null>(null);
    const [refused, setRefused] = React.useState<Refused[]>([]);

    // the search waits for a pause in typing and starts again at page 1
    React.useEffect(() => {
        const timer = setTimeout(() => {
            setQuery(search.trim());
            setPage(1);
        }, 400);
        return () => clearTimeout(timer);
    }, [search]);

    const load = React.useCallback(async () => {
        setLoading(true);
        const reply = await ajax("wfc_collections", {
            search: query, order_by: sort.by, order: sort.order, limit: LIMIT, offset: (page - 1) * LIMIT,
        });
        setLoading(false);
        if (!reply.success) {
            toast.error(reply.data?.message ?? label("request_failed"));
            return;
        }
        // the last row of the last page deleted: step back a page
        if (reply.data.items.length === 0 && page > 1) {
            setPage(page - 1);
            return;
        }
        setRows(reply.data.items);
        setTotal(reply.data.total);
        setSelected([]);
    }, [query, sort, page]);

    React.useEffect(() => {
        load();
    }, [load]);

    const remove = async (ids: number[]) => {
        setPendingDelete(null);
        const reply = await ajax("wfc_collection_delete", {ids: ids.join(",")});
        if (!reply.success) {
            toast.error(reply.data?.message ?? label("request_failed"));
            return;
        }
        if (reply.data.deleted.length > 0) {
            toast.success(reply.data.deleted.length === 1 ? label("deleted_one") : label("deleted_many", reply.data.deleted.length));
        }
        setRefused(reply.data.refused);
        load();
    };

    const sortBy = (field: string) => {
        setSort((current) => ({by: field, order: current.by === field && current.order === "asc" ? "desc" : "asc"}));
        setPage(1);
    };

    const sortable = (text: string, field: string) => {
        const isSorted = sort.by === field;
        return (
            <button type="button" data-wfc-sort={field} onClick={() => sortBy(field)}
                    className={`wdr-rbbt-inline-flex wdr-rbbt-items-center wdr-rbbt-gap-1 wdr-rbbt-border-0 wdr-rbbt-bg-transparent wdr-rbbt-p-0 wdr-rbbt-cursor-pointer ${HEAD} ${isSorted ? "!wdr-rbbt-text-ink" : "hover:!wdr-rbbt-text-ink"}`}>
                {text}
                <i aria-hidden className={`wdr wdrf-${isSorted ? (sort.order === "desc" ? "sort_down" : "sort_up") : "arrow_up_down"} wdr-rbbt-text-base ${isSorted ? "wdr-rbbt-text-ink" : "wdr-rbbt-text-fg-faint"}`}/>
            </button>
        );
    };

    const allSelected = rows.length > 0 && selected.length === rows.length;
    const toggle = (id: number) => setSelected((list) => list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
    const pages = Math.ceil(total / LIMIT);

    return (
        <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-4" data-wfc-page="collections">
            <div className="wdr-rbbt-flex wdr-rbbt-flex-wrap wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-gap-3">
                <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-3">
                    <h2 className="wdr-rbbt-m-0 wdr-rbbt-text-lg wdr-rbbt-font-semibold wdr-rbbt-text-ink">{label("title")}</h2>
                    <Button size="row" className="wdr-rbbt-gap-1.5" onClick={() => navigate("/collections/0")} data-wfc-add="">
                        <i className="wdr wdrf-add-circle wdr-rbbt-text-white" aria-hidden/>
                        {label("add_collection")}
                    </Button>
                </div>
                <a href={local().docs_url} target="_blank" rel="noopener noreferrer" data-wfc-docs=""
                   className="wdr-rbbt-inline-flex wdr-rbbt-items-center wdr-rbbt-gap-1 wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-text-link hover:wdr-rbbt-text-link-hover">
                    <i className="wdr wdrf-documentation wdr-rbbt-text-sm wdr-rbbt-leading-none" aria-hidden/>
                    {label("documentation")}
                </a>
            </div>

            <div className="wdr-rbbt-flex wdr-rbbt-flex-wrap wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-gap-3">
                {selected.length > 0 ? (
                    <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-3">
                        <span className="wdr-rbbt-text-sm wdr-rbbt-text-fg-soft">{label("selected_count", selected.length)}</span>
                        <Button size="row" variant="outline" className="wdr-rbbt-gap-1.5" onClick={() => setPendingDelete(selected)} data-wfc-bulk-delete="">
                            <i className="wdr wdrf-trash wdr-rbbt-text-danger" aria-hidden/>
                            {label("delete_selected")}
                        </Button>
                    </div>
                ) : null}
                {/* search on the right, above the table's right side (stays there with or without a selection) */}
                <Input className="!wdr-rbbt-w-[320px] wdr-rbbt-max-w-full wdr-rbbt-ml-auto" type="search" value={search}
                       aria-label={label("search_placeholder")} placeholder={label("search_placeholder")}
                       onChange={(e) => setSearch(e.target.value)} data-wfc-search=""/>
            </div>

            {loading ? <TableSkeleton rows={Math.min(Math.max(rows.length || 4, 1), LIMIT)}/> : (
            <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-rounded-[10px] wdr-rbbt-border wdr-rbbt-border-border-soft wdr-rbbt-bg-white wdr-rbbt-overflow-hidden" data-wfc-table="">
                <div className={`${GRID} wdr-rbbt-py-2.5 wdr-rbbt-border-b wdr-rbbt-border-border-soft wdr-rbbt-bg-subtle`}>
                    <div className="wdr-rbbt-col-span-8 wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-x-3">
                        <Checkbox className="!wdr-rbbt-rounded-md wdr-rbbt-h-[17px] wdr-rbbt-w-[17px]" aria-label={label("select_all")}
                                  checked={selected.length > 0 && !allSelected ? "indeterminate" : allSelected}
                                  onClick={() => setSelected(allSelected ? [] : rows.map((row) => row.id))}/>
                        {sortable(label("col_title"), "title")}
                    </div>
                    <div className={`wdr-rbbt-col-span-2 ${HEAD}`}>{label("col_filters")}</div>
                    <div className="wdr-rbbt-col-span-6">{sortable(label("col_created"), "created_at")}</div>
                    <div className="wdr-rbbt-col-span-6">{sortable(label("col_modified"), "modified_at")}</div>
                    <div className={`wdr-rbbt-col-span-2 wdr-rbbt-text-right ${HEAD}`}>{label("col_action")}</div>
                </div>

                {rows.length === 0 ? (
                    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-items-center wdr-rbbt-gap-3 wdr-rbbt-p-10" data-wfc-empty="">
                        <p className="wdr-rbbt-m-0 wdr-rbbt-text-sm wdr-rbbt-italic wdr-rbbt-text-fg">
                            {query ? label("search_empty") : label("no_collections")}
                        </p>
                    </div>
                ) : rows.map((row) => (
                    <div key={row.id} data-wfc-row={row.id}
                         className={`${GRID} wdr-rbbt-py-3 wdr-rbbt-border-b last:wdr-rbbt-border-b-0 wdr-rbbt-border-border-soft`}>
                        <div className="wdr-rbbt-col-span-8 wdr-rbbt-flex wdr-rbbt-min-w-0 wdr-rbbt-items-center wdr-rbbt-gap-x-3">
                            <Checkbox className="!wdr-rbbt-rounded-md wdr-rbbt-h-[17px] wdr-rbbt-w-[17px]" aria-label={row.title}
                                      checked={selected.includes(row.id)} onClick={() => toggle(row.id)}/>
                            <Link to={`/collections/${row.id}`} className="wdr-rbbt-min-w-0 wdr-rbbt-truncate wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-text-ink">
                                {row.title}
                            </Link>
                            <span className="wdr-rbbt-shrink-0 wdr-rbbt-text-xs wdr-rbbt-text-fg-faint">#{row.id}</span>
                        </div>
                        <div className="wdr-rbbt-col-span-2 wdr-rbbt-text-sm wdr-rbbt-text-fg-soft">{row.filters}</div>
                        <div className="wdr-rbbt-col-span-6 wdr-rbbt-text-xs wdr-rbbt-text-fg-soft" data-wfc-created="">{byOn(row.created)}</div>
                        <div className="wdr-rbbt-col-span-6 wdr-rbbt-text-xs wdr-rbbt-text-fg-soft" data-wfc-modified="">{byOn(row.modified)}</div>
                        <div className="wdr-rbbt-col-span-2 wdr-rbbt-flex wdr-rbbt-justify-end wdr-rbbt-gap-2">
                            <button type="button" className={ICON_BUTTON} onClick={() => navigate(`/collections/${row.id}`)}
                                    aria-label={label("edit")} title={label("edit")}>
                                <i className="wdr wdrf-edit wdr-rbbt-text-sm" aria-hidden/>
                            </button>
                            <button type="button" className={ICON_BUTTON} onClick={() => setPendingDelete([row.id])}
                                    aria-label={label("delete")} title={label("delete")}>
                                <i className="wdr wdrf-trash wdr-rbbt-text-sm wdr-rbbt-text-danger" aria-hidden/>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            )}

            {pages > 1 ? <PaginationControls currentPage={page} totalPages={pages} onPageChange={setPage}/> : null}

            <ConfirmDialog
                open={pendingDelete !== null}
                onClose={() => setPendingDelete(null)}
                title={pendingDelete && pendingDelete.length > 1 ? label("delete_many_title") : label("delete_title")}
                message={pendingDelete && pendingDelete.length > 1 ? label("delete_many_message", pendingDelete.length) : label("delete_message")}
                confirmText={label("delete")}
                onConfirm={() => pendingDelete && remove(pendingDelete)}
            />
            <ConfirmDialog
                open={refused.length > 0}
                onClose={() => setRefused([])}
                title={label("delete_refused_title")}
                message={label("delete_refused_message")}
            >
                {refused.map((item) => (
                    <div key={item.id} className="wdr-rbbt-mt-3" data-wfc-refused={item.id}>
                        <strong>#{item.id}: {item.title}</strong>
                        <RuleList rules={item.used_by}/>
                    </div>
                ))}
            </ConfirmDialog>
        </div>
    );
};

export default Collections;
