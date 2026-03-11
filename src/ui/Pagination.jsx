import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import ReactPaginate from "react-paginate";

export default function Pagination({ data, setCurrentItems, itemsPerPage }) {
  const { t } = useTranslation();

  function handlePageClick(event) {
    const start = event.selected * itemsPerPage;
    setCurrentItems(data?.slice(start, start + itemsPerPage));
  }
  return (
    <ReactPaginate
      previousLabel={t("previous")}
      nextLabel={t("next")}
      pageCount={Math.ceil(data?.length / itemsPerPage)}
      onPageChange={handlePageClick}
      containerClassName="flex justify-center items-center gap-3 mt-6"
      pageClassName="px-3 py-1 rounded-0 cursor-pointer transition-all duration-200 bg-transparent border border-transparent hover:border-[var(--main-color)] hover:text-[var(--main-color)] group"
      previousClassName="px-3 py-1 rounded-0 cursor-pointer transition-all duration-200 bg-transparent border border-transparent hover:border-[var(--main-color)] hover:text-[var(--main-color)] group"
      nextClassName="px-3 py-1 rounded-0 cursor-pointer transition-all duration-200 bg-transparent border border-transparent hover:border-[var(--main-color)] hover:text-[var(--main-color)] group"
      pageLinkClassName="text-[var(--main-color)] group-hover:text-[var(--main-color)] transition-all duration-200"
      previousLinkClassName="text-[var(--main-color)] group-hover:text-[var(--main-color)] transition-all duration-200"
      nextLinkClassName="text-[var(--main-color)] group-hover:text-[var(--main-color)] transition-all duration-200"
      activeClassName="!bg-transparent !border-transparent font-bold"
      activeLinkClassName="!text-[var(--main-color)] border border-[var(--main-color)] px-3"
      disabledClassName="!opacity-40 !cursor-not-allowed"
      disabledLinkClassName="!text-gray-400"
    />
  );
}
