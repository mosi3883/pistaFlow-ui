import { useState } from 'react';
import ReceiptHeader from '../components/receipts/ReceiptHeader';
import ReceiptSearch from '../components/receipts/ReceiptSearch';
import ReceiptTable from '../components/receipts/ReceiptTable';
import { useReceipts } from '../contexts/ReceiptsContext';
import { getCustomerName } from '../utils/utilities';
import { useCustomers } from '../contexts/CustomersContext';

function Receipts() {
  const [search, setSearch] = useState('');
  const { receipts } = useReceipts();
  const { customers } = useCustomers();

  const displayedReceipts =
    search === ''
      ? receipts
      : receipts.filter(function (receipt) {
          return search
            .trim()
            .split(/\s+/)
            .map((i) => getCustomerName(customers, receipt.userId).includes(i))
            .every(Boolean);
        });

  console.log(displayedReceipts);
  return (
    <>
      <ReceiptHeader />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست دریافتی‌ها</h3>
          <span className='text-muted text-sm'>
            {displayedReceipts.length} دریافتی از {receipts.length}دریافتی
          </span>
        </div>
        <ReceiptSearch onSearch={setSearch} />

        <ReceiptTable receipts={displayedReceipts} />
      </div>
    </>
  );
}

export default Receipts;
