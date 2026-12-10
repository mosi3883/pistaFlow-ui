import { useState } from 'react';
import ReceiptHeader from '../components/receipts/ReceiptHeader';

function Receipts() {
  const [search, setSearch] = useState('');
  //const { receipts } = useReceipts();
  const receipts = [];
  const displayedReceipts =
    search === ''
      ? receipts
      : receipts.filter(function (receipt) {
          return search
            .trim()
            .split(/\s+/)
            .map((i) => receipt.name.includes(i))
            .every(Boolean);
        });

  return (
    <>
      <ReceiptHeader />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست مشتریان</h3>
          <span className='text-muted text-sm'>
            {displayedReceipts.length} مشتری از {receipts.length}مشتری
          </span>
        </div>
        <ReceiptSearch onSearch={setSearch} />

        <ReceiptTable receipts={displayedReceipts} />
      </div>
    </>
  );
}

export default Receipts;
