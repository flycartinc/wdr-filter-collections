import React from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import {Button} from "@/src/components/ui/button";
import {Input} from "@/src/components/ui/input";
import {Badge} from "@/src/components/ui/badge";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/src/components/ui/dropdown-menu";
import AddRow from "@/src/components/AddRow";
import Segmented from "@/src/components/Segmented";
import FilterIcon from "@/src/components/FilterIcon";
import ProBadge from "@/src/components/ProBadge";
import {AsyncMultiSelect, Option, SingleSelect} from "@/src/components/SelectField";
import {ConfirmDialog, EditorModal, EntityRow, FieldError, FieldRow, RuleList, SectionCard, Spinner} from "@/src/components/Blocks";
import {EditSkeleton} from "@/src/components/Skeleton";
import {label} from "@/src/helpers/local";
import {ajax, searchFilterValues} from "@/src/helpers/request";
import {toast} from "@/src/helpers/toast";

/** One filter as the editor holds it: Core's shape, values with their labels ({label, value}). */
type Filter = { type: string; [field: string]: any };

interface Field {
    type?: string;
    label?: string;
    description?: string;
    placeholder?: string;
    default?: any;
    options?: Option[];
    is_searchable?: boolean;
    is_hidden?: boolean;
}

interface FilterOption extends Option {
    description?: string;
    is_pro: boolean;
}

/** Core's filter field definitions, without the hidden ones (admin-ui helpers/utils getFilterFields). */
const visibleFields = (catalogue: Record<string, { fields: Record<string, Field> }>, type: string) =>
    Object.fromEntries(Object.entries(catalogue[type]?.fields ?? {}).filter(([, field]) => !field.is_hidden));

/** The collection editor: title, Match All / Any, its filters (Discount Rules' own, edited in the same dialog as the rule editor). */
const CollectionEdit = () => {
    const navigate = useNavigate();
    const id = Number(useParams().id ?? 0);
    const [loading, setLoading] = React.useState(true);
    const [notFound, setNotFound] = React.useState("");
    const [catalogue, setCatalogue] = React.useState<Record<string, { fields: Record<string, Field> }>>({});
    const [options, setOptions] = React.useState<FilterOption[]>([]);
    const [title, setTitle] = React.useState("");
    const [relation, setRelation] = React.useState("and");
    const [filters, setFilters] = React.useState<Filter[]>([]);
    const [usedBy, setUsedBy] = React.useState<Array<{ id: number; title: string }>>([]);
    const [errors, setErrors] = React.useState<Record<string, string>>({});
    const [saving, setSaving] = React.useState(false);
    const [confirmClose, setConfirmClose] = React.useState<boolean | null>(null);
    // the filter dialog: the row being edited (null = a new one) and its draft
    const [draft, setDraft] = React.useState<{ index: number | null; filter: Filter } | null>(null);
    const [draftErrors, setDraftErrors] = React.useState<Record<string, string>>({});
    const [checking, setChecking] = React.useState(false);
    const [pendingRemove, setPendingRemove] = React.useState<number | null>(null);

    React.useEffect(() => {
        (async () => {
            setLoading(true);
            const reply = await ajax("wfc_collection", {id});
            setLoading(false);
            if (!reply.success) {
                setNotFound(reply.data?.message ?? label("request_failed"));
                return;
            }
            setCatalogue(reply.data.filter_fields);
            setOptions(reply.data.filter_options);
            const collection = reply.data.collection;
            setTitle(collection?.title ?? "");
            setRelation(collection?.relation_type === "or" ? "or" : "and");
            setFilters(collection?.filters ?? []);
            setUsedBy(reply.data.used_by ?? []);
            setErrors({});
        })();
    }, [id]);

    const optionOf = (type: string) => options.find((option) => option.value === type);

    const openNew = (type: string) => {
        const filter: Filter = {type};
        Object.entries(visibleFields(catalogue, type)).forEach(([name, field]) => filter[name] = field.default ?? "");
        setDraftErrors({});
        setDraft({index: null, filter});
    };

    const openEdit = (index: number) => {
        setDraftErrors({});
        setDraft({index, filter: {...filters[index]}});
    };

    // the server checks the row with Core's own validation before it joins the list (the collection is saved by Save)
    const keepDraft = async () => {
        if (!draft) return;
        setChecking(true);
        const reply = await ajax("wfc_filter_validate", {filter: JSON.stringify(draft.filter)});
        setChecking(false);
        if (!reply.success) {
            setDraftErrors(reply.data?.field_error ?? {});
            if (!reply.data?.field_error) toast.error(reply.data?.message ?? label("request_failed"));
            return;
        }
        setFilters((list) => draft.index === null ? [...list, draft.filter] : list.map((f, i) => i === draft.index ? draft.filter : f));
        // a row's earlier server errors no longer apply
        setErrors(({filters: _, ...rest}) => Object.fromEntries(Object.entries(rest).filter(([key]) => !key.startsWith("filters."))));
        setDraft(null);
    };

    const save = async (close: boolean) => {
        setConfirmClose(null);
        setSaving(true);
        const reply = await ajax("wfc_collection_save", {id, title, relation_type: relation, filters: JSON.stringify(filters)});
        setSaving(false);
        if (!reply.success) {
            setErrors(reply.data?.field_error ?? {});
            toast.error(reply.data?.message ?? label("request_failed"));
            return;
        }
        setErrors({});
        toast.success(reply.data.message);
        if (close) navigate("/collections");
        else if (id === 0) navigate(`/collections/${reply.data.id}`, {replace: true});
    };

    // a collection rules use: say which before the change reaches them (v2 concept 7)
    const askSave = (close: boolean) => usedBy.length > 0 && id > 0 ? setConfirmClose(close) : save(close);

    if (loading) return <EditSkeleton/>;
    if (notFound) {
        return (
            <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-items-start wdr-rbbt-gap-3" data-wfc-page="collection" data-wfc-not-found="">
                <p className="wdr-rbbt-m-0 wdr-rbbt-text-sm wdr-rbbt-text-danger">{notFound}</p>
                <Link to="/collections" className="wdr-rbbt-text-sm wdr-rbbt-text-link">← {label("title")}</Link>
            </div>
        );
    }

    const rowError = (index: number) => Object.keys(errors).some((key) => key.startsWith(`filters.${index}.`));
    const caption = (filter: Filter) => Object.entries(visibleFields(catalogue, filter.type)).map(([name, field]) => {
        const value = filter[name];
        if (Array.isArray(value)) {
            return (
                <span key={name} className="wdr-rbbt-inline-flex wdr-rbbt-flex-wrap wdr-rbbt-gap-1">
                    {value.map((item: Option, i: number) => <Badge key={i} className="!wdr-rbbt-rounded-chip">{item.label}</Badge>)}
                </span>
            );
        }
        return field.options?.find((option) => option.value === value)?.label ?? (field.type === "select" ? null : value);
    });

    // the header button opens its menu at its end, the full-width row centred (admin-ui TypeDropdown)
    const typeMenu = (trigger: React.ReactNode, align: "end" | "center") => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
            <DropdownMenuContent align={align} data-wfc-filter-types="">
                {options.map((option) => (
                    <DropdownMenuItem key={option.value} disabled={!option.is_pro} onClick={() => option.is_pro && openNew(option.value)}
                                      className="!wdr-rbbt-p-2 wdr-rbbt-w-full wdr-rbbt-flex wdr-rbbt-items-start wdr-rbbt-justify-between wdr-rbbt-gap-3">
                        <span className="wdr-rbbt-min-w-0 wdr-rbbt-flex-1 wdr-rbbt-text-sm">{option.label}</span>
                        {!option.is_pro ? <ProBadge text={label("pro")}/> : null}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );

    const draftOption = draft ? optionOf(draft.filter.type) : undefined;
    const setDraftField = (name: string, value: any) => {
        if (!draft) return;
        setDraft({...draft, filter: {...draft.filter, [name]: value}});
        setDraftErrors(({[name]: _, ...rest}) => rest);
    };

    return (
        <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-4" data-wfc-page="collection" data-wfc-id={id}>
            <div className="wdr-rbbt-flex wdr-rbbt-flex-wrap wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-gap-3">
                <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-3">
                    <Link to="/collections" className="wdr-rbbt-text-sm wdr-rbbt-text-link">← {label("title")}</Link>
                    <h2 className="wdr-rbbt-m-0 wdr-rbbt-text-lg wdr-rbbt-font-semibold wdr-rbbt-text-ink">
                        {id > 0 ? label("edit_collection") : label("new_collection")}
                    </h2>
                    {id > 0 ? (
                        <span className="wdr-rbbt-text-sm wdr-rbbt-text-fg-help" data-wfc-collection-id="">
                            {label("collection_id")} <b className="wdr-rbbt-text-ink">{id}</b>
                        </span>
                    ) : null}
                </div>
                <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-2">
                    <Button size="row" variant="outline" onClick={() => navigate("/collections")} data-wfc-cancel="">{label("cancel")}</Button>
                    <Button size="row" variant="outline" disabled={saving} onClick={() => askSave(true)} data-wfc-save-close="">{label("save_close")}</Button>
                    <Button size="row" disabled={saving} onClick={() => askSave(false)} data-wfc-save=""
                            className="wdr-rbbt-flex wdr-rbbt-min-w-[80px] wdr-rbbt-justify-center wdr-rbbt-gap-2">
                        {saving ? <Spinner/> : null}
                        {label("save")}
                    </Button>
                </div>
            </div>

            <SectionCard title={label("title_heading")}>
                <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-2">
                    <Input value={title} maxLength={255} placeholder={label("title_placeholder")} aria-label={label("title_heading")}
                           className={errors.title ? "wdr-input-error" : ""} onChange={(e) => {
                               setTitle(e.target.value);
                               setErrors(({title: _, ...rest}) => rest);
                           }} data-wfc-title=""/>
                    <FieldError error={errors.title}/>
                </div>
            </SectionCard>

            <SectionCard
                title={label("filters_title")}
                desc={label("filters_desc")}
                action={typeMenu(<AddRow label={label("add_filter")} className="!wdr-rbbt-h-8 !wdr-rbbt-w-auto wdr-rbbt-px-3" data-wfc-add-filter="top"/>, "end")}
            >
                <div className="wdr-rbbt-flex wdr-rbbt-flex-wrap wdr-rbbt-items-center wdr-rbbt-gap-3" data-wfc-relation={relation}>
                    <span className="wdr-rbbt-text-label wdr-rbbt-font-semibold wdr-rbbt-text-fg">{label("relation")}</span>
                    <Segmented label={label("relation")} value={relation} onChange={setRelation}
                               options={[{value: "and", label: label("match_all")}, {value: "or", label: label("match_any")}]}/>
                    <span className="wdr-rbbt-text-help wdr-rbbt-text-fg-help">{relation === "or" ? label("match_any_help") : label("match_all_help")}</span>
                </div>

                {filters.length > 0 ? (
                    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-3">
                        {filters.map((filter, i) => (
                            <div key={i} className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-2">
                                <EntityRow index={i} iconNode={<FilterIcon type={filter.type}/>} title={optionOf(filter.type)?.label ?? filter.type}
                                           caption={caption(filter)} hasError={rowError(i)}
                                           onEdit={Object.keys(visibleFields(catalogue, filter.type)).length > 0 ? () => openEdit(i) : undefined}
                                           onDelete={() => setPendingRemove(i)}/>
                                {rowError(i) ? <FieldError error={label("filter_error")}/> : null}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-2 wdr-rbbt-border wdr-rbbt-border-caution-border wdr-rbbt-rounded-section wdr-rbbt-p-3 wdr-rbbt-bg-caution-fill" data-wfc-no-filters="">
                        <i className="wdr wdrf-info-circle wdr-rbbt-text-destructive" aria-hidden/>
                        <span className="wdr-rbbt-text-[12px] wdr-rbbt-text-destructive">{label("no_filters")}</span>
                    </div>
                )}
                {typeMenu(<AddRow label={label("add_filter")} data-wfc-add-filter="bottom"/>, "center")}
            </SectionCard>

            {draft ? (
                <EditorModal open onClose={() => setDraft(null)} title={draftOption?.label ?? draft.filter.type}
                             description={draftOption?.description || label("filters_desc")} onSave={keepDraft} saving={checking}>
                    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-5">
                        {Object.entries(visibleFields(catalogue, draft.filter.type)).map(([name, field]) => (
                            <div key={name} data-wfc-filter-field={name} className="wdr-rbbt-contents">
                                <FieldRow heading={field.label} help={field.description} error={draftErrors[name]}>
                                    {field.type === "select" && field.is_searchable ? (
                                        <AsyncMultiSelect
                                            value={Array.isArray(draft.filter[name]) ? draft.filter[name] : []}
                                            placeholder={field.placeholder}
                                            error={draftErrors[name]}
                                            loadOptions={(search) => search.trim().length < 2 ? Promise.resolve([]) : searchFilterValues(draft.filter.type, search)}
                                            onChange={(value) => setDraftField(name, value)}
                                        />
                                    ) : field.type === "select" ? (
                                        <SingleSelect value={String(draft.filter[name] ?? "")} options={field.options ?? []}
                                                      placeholder={field.placeholder} error={draftErrors[name]}
                                                      onChange={(value) => setDraftField(name, value)}/>
                                    ) : (
                                        <Input value={draft.filter[name] ?? ""} placeholder={field.placeholder}
                                               className={draftErrors[name] ? "wdr-input-error" : ""}
                                               onChange={(e) => setDraftField(name, e.target.value)}/>
                                    )}
                                </FieldRow>
                            </div>
                        ))}
                    </div>
                </EditorModal>
            ) : null}

            <ConfirmDialog
                open={pendingRemove !== null}
                onClose={() => setPendingRemove(null)}
                title={label("remove_filter_title")}
                message={label("remove_filter_message")}
                confirmText={label("delete")}
                onConfirm={() => {
                    setFilters((list) => list.filter((_, i) => i !== pendingRemove));
                    setErrors({});
                    setPendingRemove(null);
                }}
            />
            <ConfirmDialog
                open={confirmClose !== null}
                onClose={() => setConfirmClose(null)}
                title={label("save_used_title")}
                message={label("save_used_message")}
                confirmText={label("save")}
                onConfirm={() => save(Boolean(confirmClose))}
            >
                <RuleList rules={usedBy}/>
            </ConfirmDialog>
        </div>
    );
};

export default CollectionEdit;
