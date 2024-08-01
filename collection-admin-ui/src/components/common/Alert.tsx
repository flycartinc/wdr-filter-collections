import React from "react";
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
import {AlertDialogProps, BulkActionFunction, DuplicateFunction, TrashFunction} from './common.types';

export const Alert: React.FC<AlertDialogProps> = ({values}) => {
    const handleActions = () => {
        if (values?.status === "trash" && values.ids) {
            return () => (values?.action as BulkActionFunction)(values.status, values.ids);

        } else if (values?.status === "trash" && !values.ids) {
            return () => (values?.action as TrashFunction)(values.status, values.id);
        } else if (values?.status != "trash" && values?.ids) {
            return () => (values?.action as BulkActionFunction)(values.status, values?.ids);
        } else {
            //@ts-ignore
            return () => (values?.action as DuplicateFunction)(values?.id);
        }
    };

    return (
        <AlertDialog open={values?.show} onOpenChange={values?.setShow}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{values?.title}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {values?.message}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction
                        className=" !wdr-rbbt-bg-white !wdr-rbbt-text-black wdr-rbbt-border !wdr-rbbt-rounded-md hover:!wdr-rbbt-bg-white hover:!wdr-rbbt-text-black"
                        onClick={handleActions()}>{values?.ok}</AlertDialogAction>
                    <AlertDialogCancel
                        className=" focus-visible:!wdr-rbbt-ring-offset-0 focus-visible:!wdr-rbbt-ring-0 !wdr-rbbt-bg-primary !wdr-rbbt-text-white hover:!wdr-rbbt-bg-primary hover:!wdr-rbbt-text-white"
                        onClick={() => values?.setShow(false)}>{values?.cancel}</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};
