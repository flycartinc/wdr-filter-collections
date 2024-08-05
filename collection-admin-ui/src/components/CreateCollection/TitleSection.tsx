import {useErrorState, useLabelsState, useCollectionState} from "../../zustand";
import { getErrorMessage, handleFields} from "../../helpers/utils";
import {
    ColWrapper,
    InputWrapper,
    RowWrapper,
    Text,
} from "../common/Index";
import React, {useRef} from "react";
import {ChooseCollectionProps} from "./CreateCollection.types";
import {Switch} from '@/src/components/ui/switch';
import {Input} from '@/src/components/ui/input';
import {Badge} from "@/src/components/ui/badge";
import {Card} from "@/src/components/ui/card";

export interface TitleSectionProps {
    actionType: string;
    loading: boolean;
    collection_id?: string;
}

const TitleSection: React.FC<TitleSectionProps> = ({actionType, loading, collection_id}) => {

    const {errors, errorList} = useErrorState();
    const titleInputRef = useRef(null);

    React.useEffect(() => {
        if (titleInputRef.current && (collection_id === "0" && !(errorList.length > 0))) {
            // @ts-ignore
            titleInputRef?.current?.focus();
        }
    }, [collection_id, errorList]);
    const {labels} = useLabelsState();
    const collectionLabels = labels.collection;
    const commonLabels = labels.common;
    const State = useCollectionState().collectionState;
    const setState = useCollectionState().setCollectionState;

    return (
        <Card className='wdr-rbbt-p-4 !wdr-rbbt-shadow-md'>
            <ColWrapper>
                <RowWrapper justifyContent={"wdr-rbbt-justify-between"}
                            width='!wdr-rbbt-w-full'>
                    <RowWrapper alignItems={"wdr-rbbt-items-center"} width='!wdr-rbbt-w-1/2'>
                        <InputWrapper width={"wdr-rbbt-w-70%"}
                                      errorMessage={errorList.includes("title") && getErrorMessage(errors, "title")}
                        >
                            <Input
                                className={`${errorList.includes("title") && 'wdr-input-error'} !wdr-rbbt-border-2 !wdr-rbbt-border-dark`}
                                ref={titleInputRef}
                                placeholder={collectionLabels.collection_name_placeholder}
                                value={State.title}
                                onChange={(e) => {
                                    setState(handleFields(State, e.target.value, "title"));
                                }}
                            />
                        </InputWrapper>
                    </RowWrapper>
                </RowWrapper>
                {/*<Card className='wdr-rbbt-p-2 wdr-rbbt-drop-shadow-sm'>*/}
                {/*</Card>*/}
            </ColWrapper>
        </Card>
    );
};

export default TitleSection;