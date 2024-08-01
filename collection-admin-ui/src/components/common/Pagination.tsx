import React from 'react';
import ReactPaginate from "react-paginate";
import {useLabelsState} from "../../zustand";
import {PaginationProps} from "./common.types";

const Pagination = ({handlePageClick, pageCount, forcePage, loading}: PaginationProps) => {
    const commonLabels = useLabelsState().labels.common;
    return <ReactPaginate
        previousLabel={
            <p className="  wdr-rbbt-text-md  wdr-rbbt-text-black-light wdr-rbbt-bg-transparent wdr-rbbt-p-2 wdr-rbbt-scale-125 ">{commonLabels.previous} </p>
        }
        nextLabel={
            <p className=" wdr-rbbt-text-md  wdr-rbbt-text-black-light wdr-rbbt-bg-transparent wdr-rbbt-p-2 wdr-rbbt-scale-125 ">{commonLabels.next} </p>
        }
        prevPageRel={null}
        breakLabel={"..."}
        pageCount={pageCount}
        forcePage={forcePage}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        onPageChange={handlePageClick}
        breakClassName={"wdr-rbbt-m-0"}
        breakLinkClassName={"wdr-rbbt-shadow-none wdr-rbbt-outline-none wdr-rbbt-border-0"}
        previousClassName={`wdr-rbbt-m-0 page-navigate ${loading && "wdr-rbbt-pointer-events-none"}`}
        nextClassName={`wdr-rbbt-m-0 wdr-rbbt-page-navigate ${loading && "wdr-rbbt-pointer-events-none"}`}
        // onPageActive={true}
        pageLinkClassName={
            "wdr-rbbt-px-3 wdr-rbbt-py-2 wdr-rbbt-border wdr-rbbt-border-light_border wdr-rbbt-rounded wdr-rbbt-text-md wdr-rbbt-cursor-pointer hover:wdr-rbbt-bg-primary hover:wdr-rbbt-text-white hover:wdr-rbbt-border-white wdr-rbbt-font-medium"
        }
        activeLinkClassName={
            "wdr-rbbt-px-3 focus:wdr-rbbt-text-white focus:wdr-rbbt-shadow-none wdr-rbbt-py-2 wdr-rbbt-bg-primary wdr-rbbt-rounded wdr-rbbt-text-md wdr-rbbt-cursor-pointer wdr-rbbt-shadow-none wdr-rbbt-border-0 wdr-rbbt-outline-none active:wdr-rbbt-text-white hover:wdr-rbbt-text-white wdr-rbbt-font-medium wdr-rbbt-text-white"
        }
        pageClassName={`wdr-rbbt-m-0 ${loading && "wdr-rbbt-pointer-events-none"} `}
        activeClassName={`wdr-rbbt-m-0 ${loading && "wdr-rbbt-pointer-events-none"}`}
        containerClassName={
            "wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-list-none wdr-rbbt-space-x-2 "
        }
    />
};

export default Pagination;