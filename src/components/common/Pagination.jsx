//import { Link } from 'react-router';
import { getPersianNumber } from '../../utils/utilities';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

function Pagination({ handlePagination, page = 1, allCount = 0, perPage = 10 }) {
  console.log(handlePagination, page, allCount, perPage);
  const lastPage = Math.ceil(allCount / perPage);

  return (
    <div className='my-3  flex items-center justify-center text-sm'>
      <button
        className='border p-0.5 mx-2 rounded-full text-xl cursor-pointer hover:bg-primary hover:text-white transition-colors disabled:cursor-default disabled:opacity-0'
        disabled={page === 1}
        onClick={() => handlePagination(page - 1)}
      >
        <LuChevronRight />
      </button>
      صفحه {getPersianNumber(page)} از {getPersianNumber(lastPage)}
      <button
        className='border p-0.5 mx-2 rounded-full text-xl cursor-pointer hover:bg-primary hover:text-white transition-colors disabled:cursor-default disabled:opacity-0'
        disabled={page === lastPage}
        onClick={() => handlePagination(page + 1)}
      >
        <LuChevronLeft />
      </button>
    </div>
  );
}

export default Pagination;
