import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Hàm xử lý chuyển trang
  const goToFirst = () => onPageChange(1);
  const goToPrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };
  const goToNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };
  const goToLast = () => onPageChange(totalPages);

  return (
    <nav>
      <ul className="pagination justify-content-center">
        {/* Nút First */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={goToFirst} disabled={currentPage === 1}>
            First
          </button>
        </li>

        {/* Nút Previous */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={goToPrevious} disabled={currentPage === 1}>
            Previous
          </button>
        </li>

        {/* Các nút trang số */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(page)}>
              {page}
            </button>
          </li>
        ))}

        {/* Nút Next */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={goToNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </li>

        {/* Nút Last */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={goToLast} disabled={currentPage === totalPages}>
            Last
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;