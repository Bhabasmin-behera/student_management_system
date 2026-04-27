import React from "react";

function Pagination({ currentPage, totalPages, setCurrentPage }) {
  let pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div>
      {pages.map((page) => (
        <button
          key={page}
          className="btn btn-secondary m-1"
          onClick={() => setCurrentPage(page)}
        >
          {page}
        </button>
      ))}
    </div>
  );
}

export default Pagination;