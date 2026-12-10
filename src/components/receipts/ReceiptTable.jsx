import { useState } from 'react';
import { LuPencil, LuTrash2 } from 'react-icons/lu';
import Modal from '../../ui/Modal';

import ReceiptForm from './ReceiptForm';
import NoReceipt from './NoReceipt';
import { useReceipts } from '../../contexts/ReceiptsContext';
import { useCustomers } from '../../contexts/CustomersContext';
import { getCustomerName } from '../../utils/utilities';
function ReceiptTable({ receipts = [] }) {
  const { deleteReceipt } = useReceipts();
  const { customers } = useCustomers();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [receipt, setReceipt] = useState({});
  function handleEdit(id) {
    setReceipt(receipts.find((c) => c.id === id));
    setIsModalOpen(true);
  }

  function handleDelete(id) {
    //? needs toast conform
    confirm('آیا دریافتی حذف شود؟') ? deleteReceipt(id) : '';
  }

  function handleClose() {
    setIsModalOpen(false);
  }
  if (receipts.length === 0) {
    return <NoReceipt message='دریافتی وجود ندارد' />;
  }

  function getPersianPaymentMethod(paymentMethod) {
    switch (paymentMethod) {
      case 'cash':
        return 'نقدی';
      case 'card':
        return 'کارتخوان';
      case 'transfer':
        return 'واریزی';
      default:
        return '-';
    }
  }
  //{ id: 31, userId: 31, amount: 14500000, date: '2026-11-25', paymentMethod: 'cash', description: '' }
  return (
    <>
      <table className='w-full'>
        <thead className='bg-slate-50 text-muted'>
          <tr className='border-slate-100 border-b'>
            <th className='px-4 py-3 text-xs text-right'>تاریخ</th>
            <th className='px-4 py-3 text-xs text-right'>نام مشتری</th>
            <th className='px-4 py-3 text-xs text-right'>روش پرداخت</th>
            <th className='px-4 py-3 text-xs text-right'>مبلغ</th>
            <th className='px-4 py-3 text-xs text-center'>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {receipts.map((receipt) => (
            <tr className='hover:bg-slate-50 border-border/30 border-b transition-colors duration-150' key={receipt.id}>
              <td className='px-4 py-4 text-sm text-right'>
                {Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(receipt.date))}
              </td>
              <td className='px-4 py-4 text-sm text-right'>{getCustomerName(customers, receipt.userId)}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianPaymentMethod(receipt.paymentMethod)}</td>
              <td className='px-4 py-4 text-sm text-right'> {Intl.NumberFormat('fa-IR').format(receipt.amount)}</td>
              <td className='px-4 py-4 text-sm text-right'>
                <div className='flex justify-center gap-3'>
                  <button className='p-2 cursor-pointer' onClick={() => handleEdit(receipt.id)}>
                    <LuPencil size={20} />
                  </button>
                  <button className='p-2 cursor-pointer' onClick={() => handleDelete(receipt.id)}>
                    <LuTrash2 size={20} className='text-red-700 hover:text-red-500 transition-colors duration-150' />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal isOpen={isModalOpen} handleClose={handleClose} className='max-w-md'>
        <ReceiptForm editMode receipt={receipt} handleClose={handleClose} />
      </Modal>
    </>
  );
}

export default ReceiptTable;
