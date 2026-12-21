import { useState } from 'react';
import ReceiptHeader from '../components/receipts/ReceiptHeader';
import ReceiptSearch from '../components/receipts/ReceiptSearch';
import ReceiptTable from '../components/receipts/ReceiptTable';
import { useReceipts } from '../contexts/ReceiptsContext';
import { getCustomerName } from '../utils/utilities';
import { useCustomers } from '../contexts/CustomersContext';
import Pagination from '../components/common/Pagination';
import { usePagination } from '../components/hooks/usePagination';

function Receipts() {
  const [search, setSearch] = useState('');
  const { receipts } = useReceipts();
  const { customers } = useCustomers();

  const searchedReceipts =
    search === ''
      ? receipts
      : receipts.filter(function (receipt) {
          return search
            .trim()
            .split(/\s+/)
            .map((i) => getCustomerName(customers, receipt.customerId).includes(i))
            .every(Boolean);
        });

  const PER_PAGE = 10;
  const { page, setPage, pageData: displayedReceipts } = usePagination({ data: searchedReceipts, perPage: PER_PAGE });
  function handleSearch(s) {
    setSearch(s);
    setPage(1);
  }
  return (
    <>
      <ReceiptHeader />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست دریافتی‌ها</h3>
          <span className='text-muted text-sm'>
            {displayedReceipts.length} دریافتی از {receipts.length} دریافتی
          </span>
        </div>
        <ReceiptSearch onSearch={handleSearch} />

        <ReceiptTable receipts={displayedReceipts} />
        <div className='flex justify-center items-center mt-2'>
          <Pagination page={page} handlePagination={setPage} allCount={searchedReceipts.length} perPage={PER_PAGE} />
        </div>
      </div>
    </>
  );
}

export default Receipts;
