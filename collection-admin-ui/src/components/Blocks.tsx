import React from "react";
import {Card} from "@/src/components/ui/card";
import {Button} from "@/src/components/ui/button";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/src/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/src/components/ui/alert-dialog";
import {label} from "@/src/helpers/local";

/*
 * The editor's building blocks, copied from Discount Rules' admin-ui (common/SectionCard, common/EntityRow,
 * create_rule/common/FieldRow, create_rule/common/RuleEditorModal, common/Alert) so the add-on's screens look like the rule
 * editor. Separate bundles: copied, not imported.
 */

/** Card with a title, help line and a right-aligned action. */
export const SectionCard = ({title, desc, action, children}: {
    title: string;
    desc?: React.ReactNode;
    action?: React.ReactNode;
    children?: React.ReactNode;
}) => (
    <Card className="wdr-rbbt-p-5">
        <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-4">
            <div className="wdr-rbbt-flex wdr-rbbt-items-start wdr-rbbt-justify-between wdr-rbbt-gap-4">
                <div className="wdr-rbbt-flex wdr-rbbt-min-w-0 wdr-rbbt-flex-col wdr-rbbt-gap-1">
                    <h3 className="wdr-rbbt-text-sm wdr-rbbt-font-semibold wdr-rbbt-leading-tight wdr-rbbt-text-fg">{title}</h3>
                    {desc && <p className="wdr-rbbt-text-help wdr-rbbt-text-fg-help">{desc}</p>}
                </div>
                {action ? <div className="wdr-rbbt-shrink-0">{action}</div> : null}
            </div>
            {children}
        </div>
    </Card>
);

/** One filter in the list: icon tile, `Title › method › values`, edit and delete buttons. */
export const EntityRow = ({iconNode, title, caption, onEdit, onDelete, hasError = false, index}: {
    iconNode: React.ReactNode;
    title: React.ReactNode;
    caption: React.ReactNode[];
    onEdit?: () => void;
    onDelete: () => void;
    hasError?: boolean;
    index: number;
}) => (
    <div
        data-wfc-filter-row={index}
        className={`wdr-entity-row wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-3 wdr-rbbt-rounded-control wdr-rbbt-border wdr-rbbt-px-3 wdr-rbbt-py-2.5 wdr-rbbt-bg-surface ${
            hasError ? "wdr-rbbt-border-danger" : "wdr-rbbt-border-border-soft"
        }`}
    >
        <div className="wdr-rbbt-flex wdr-rbbt-h-9 wdr-rbbt-w-9 wdr-rbbt-shrink-0 wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-rounded-control wdr-rbbt-bg-subtle">
            {iconNode}
        </div>
        <div className="wdr-rbbt-flex wdr-rbbt-min-w-0 wdr-rbbt-flex-1 wdr-rbbt-flex-wrap wdr-rbbt-items-center wdr-rbbt-gap-x-2 wdr-rbbt-gap-y-1">
            <span className="wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-text-fg">{title}</span>
            {caption.filter(Boolean).map((part, i) => (
                <React.Fragment key={i}>
                    <i className="wdr wdrf-chevron-small-right wdr-rbbt-text-xs wdr-rbbt-text-fg-faint" aria-hidden/>
                    <span className="wdr-rbbt-text-sm wdr-rbbt-text-fg-soft">{part}</span>
                </React.Fragment>
            ))}
        </div>
        <div className="wdr-rbbt-flex wdr-rbbt-shrink-0 wdr-rbbt-items-center wdr-rbbt-gap-2">
            {onEdit ? (
                <button type="button" onClick={onEdit} aria-label={label("edit")} title={label("edit")}
                        className="wdr-rbbt-flex wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-rounded-row wdr-rbbt-border wdr-rbbt-border-border-soft wdr-rbbt-text-fg hover:wdr-rbbt-bg-subtle">
                    <i className="wdr wdrf-edit wdr-rbbt-text-sm" aria-hidden/>
                </button>
            ) : null}
            <button type="button" onClick={onDelete} aria-label={label("delete")} title={label("delete")}
                    className="wdr-rbbt-flex wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-rounded-row wdr-rbbt-border wdr-rbbt-border-border-soft hover:wdr-rbbt-bg-subtle">
                <i className="wdr wdrf-trash wdr-rbbt-text-sm wdr-rbbt-text-danger" aria-hidden/>
            </button>
        </div>
    </div>
);

/** The red line under a field (icon pinned to the first line). */
export const FieldError = ({error}: { error?: string }) => error ? (
    <span className="wdr-rbbt-flex wdr-rbbt-items-start wdr-rbbt-gap-1.5 wdr-rbbt-text-help wdr-rbbt-text-danger">
        <i className="wdr wdrf-info-circle wdr-rbbt-text-[13px] wdr-rbbt-mt-[2px] wdr-rbbt-shrink-0" aria-hidden/>
        <span className="wdr-rbbt-min-w-0">{error}</span>
    </span>
) : null;

/** One field in the drawer: heading, control, help (only when it differs from the heading), error. */
export const FieldRow = ({heading, help, error, children}: {
    heading?: string;
    help?: string;
    error?: string;
    children: React.ReactNode;
}) => (
    <div className="wdr-rbbt-flex wdr-rbbt-min-w-0 wdr-rbbt-flex-col wdr-rbbt-gap-2">
        {heading ? <h3 className="wdr-rbbt-text-label wdr-rbbt-font-semibold wdr-rbbt-text-fg">{heading}</h3> : null}
        {children}
        {help && help !== heading ? <span className="wdr-rbbt-text-help wdr-rbbt-text-fg-help">{help}</span> : null}
        <FieldError error={error}/>
    </div>
);

/** The filter drawer's dialog: header, scrolling body, Cancel / Save footer. */
export const EditorModal = ({open, onClose, title, description, onSave, saving, children}: {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    onSave: () => void;
    saving: boolean;
    children: React.ReactNode;
}) => (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
        <DialogContent
            data-wfc-filter-dialog=""
            className="!wdr-rbbt-flex !wdr-rbbt-max-h-[min(560px,90vh)] !wdr-rbbt-h-fit !wdr-rbbt-w-[min(560px,92vw)] !wdr-rbbt-max-w-[min(560px,92vw)] !wdr-rbbt-flex-col !wdr-rbbt-gap-0 !wdr-rbbt-overflow-visible !wdr-rbbt-p-0 sm:!wdr-rbbt-rounded-frame"
            aria-describedby="wfc-filter-modal-desc"
        >
            <DialogDescription id="wfc-filter-modal-desc" className="wdr-rbbt-sr-only">{title}</DialogDescription>
            <div className="wdr-rbbt-flex wdr-rbbt-min-h-0 wdr-rbbt-h-full wdr-rbbt-flex-col">
                <div className="wdr-rbbt-shrink-0 wdr-rbbt-border-b wdr-rbbt-border-border-soft wdr-rbbt-px-6 wdr-rbbt-py-4">
                    <DialogHeader className="wdr-rbbt-space-y-1 sm:wdr-rbbt-text-left">
                        <DialogTitle className="wdr-rbbt-text-[15px] wdr-rbbt-font-bold wdr-rbbt-text-ink">{title}</DialogTitle>
                        {description ? <DialogDescription className="wdr-rbbt-text-help wdr-rbbt-text-fg-help">{description}</DialogDescription> : null}
                    </DialogHeader>
                </div>
                <div className="wdr-condition-modal-scroll wdr-rbbt-px-6 wdr-rbbt-pt-5 wdr-rbbt-pb-5 wdr-rbbt-flex-1 wdr-rbbt-overflow-y-auto wdr-rbbt-pr-5"
                     style={{height: "min(360px, calc(90vh - 210px))"}}>
                    {children}
                </div>
                <div className="wdr-rbbt-flex wdr-rbbt-shrink-0 wdr-rbbt-justify-end wdr-rbbt-gap-2 wdr-rbbt-border-t wdr-rbbt-border-border-soft wdr-rbbt-bg-surface wdr-rbbt-px-6 wdr-rbbt-py-4 sm:!wdr-rbbt-rounded-b-frame">
                    <Button variant="outline" type="button" size="row" className="!wdr-rbbt-w-auto !wdr-rbbt-rounded-control" onClick={onClose}>
                        {label("cancel")}
                    </Button>
                    <Button size="row" type="button" onClick={onSave} disabled={saving}
                            className="wdr-rbbt-flex wdr-rbbt-w-[105px] wdr-rbbt-justify-center wdr-rbbt-gap-3 !wdr-rbbt-rounded-control">
                        {saving ? <Spinner/> : null}
                        {label("save")}
                    </Button>
                </div>
            </div>
        </DialogContent>
    </Dialog>
);

export const Spinner = () => (
    <span className="wdr-rbbt-w-5 wdr-rbbt-h-5 wdr-rbbt-border-2 wdr-rbbt-border-white wdr-rbbt-border-t-transparent wdr-rbbt-rounded-full wdr-rbbt-animate-spin"/>
);

/** `#id: title` per rule (v2 listed the linked rules this way in its delete / save dialogs). */
export const RuleList = ({rules}: { rules: Array<{ id: number | string; title: string }> }) => (
    <ul className="wdr-rbbt-m-0 wdr-rbbt-mt-2 wdr-rbbt-list-disc wdr-rbbt-pl-5" data-wfc-rule-list="">
        {rules.map((rule) => <li key={rule.id}>#{rule.id}: {rule.title}</li>)}
    </ul>
);

/**
 * Confirm dialog (admin-ui common/Alert's look). Without `onConfirm` it only informs: one button, which closes it.
 * Closed = not rendered (as EditorModal): Radix keeps a closing dialog until its fade-out ends, and one reopened during the fade-out
 * and closed again missed that end and stayed on screen behind the next dialog (delete → Cancel → Delete → Collection in use).
 */
export const ConfirmDialog = ({open, onClose, title, message, confirmText, onConfirm, children}: {
    open: boolean;
    onClose: () => void;
    title: string;
    message: React.ReactNode;
    confirmText?: string;
    onConfirm?: () => void;
    children?: React.ReactNode;
}) => open ? (
    <AlertDialog open onOpenChange={(next) => !next && onClose()}>
        <AlertDialogContent data-wfc-confirm="">
            <AlertDialogHeader>
                <AlertDialogTitle>{title}</AlertDialogTitle>
                <AlertDialogDescription asChild>
                    <div>{message}{children}</div>
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                {onConfirm ? (
                    <AlertDialogAction
                        className="!wdr-rbbt-bg-white !wdr-rbbt-text-black wdr-rbbt-border !wdr-rbbt-rounded-md hover:!wdr-rbbt-bg-white hover:!wdr-rbbt-text-black"
                        onClick={onConfirm}>{confirmText}</AlertDialogAction>
                ) : null}
                <AlertDialogCancel
                    className="focus-visible:!wdr-rbbt-ring-offset-0 focus-visible:!wdr-rbbt-ring-0 !wdr-rbbt-bg-primary !wdr-rbbt-text-white hover:!wdr-rbbt-bg-primary hover:!wdr-rbbt-text-white"
                    onClick={onClose}>{onConfirm ? label("cancel") : label("ok")}</AlertDialogCancel>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
) : null;
