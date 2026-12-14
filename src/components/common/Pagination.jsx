//import { Link } from 'react-router';
import { getPersianNumber } from '../../utils/utilities';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

function Pagination() {
  const page = 14;
  const perPage = 10;
  const data = Array.from({ length: 153 }, (_, i) => i + 1);

  const lastPage = Math.ceil(data.length / perPage);
  if (lastPage === 1) return null;
  // const pages = Array.from({ length: lastPage }, (_, i) => i + 1);
  return (
    <div className='p-2 flex items-center text-sm'>
      {page > 1 && (
        <button className='border p-0.5 mx-2 rounded-full text-xl'>
          <LuChevronRight />
        </button>
      )}
      صفحه
      {getPersianNumber(page)} از {getPersianNumber(lastPage)}
      {page < lastPage && (
        <button className='border p-0.5 mx-2 rounded-full text-xl'>
          <LuChevronLeft />
        </button>
      )}
    </div>
  );
}

export default Pagination;
