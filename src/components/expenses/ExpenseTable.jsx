import { useState } from 'react';
import { LuPencil, LuTrash2 } from 'react-icons/lu';
import Modal from '../../ui/Modal';

import ExpenseForm from './ExpenseForm';
import NoExpense from './NoExpense';
import { useExpenses } from '../../contexts/ExpensesContext';
import { getCustomerName, getPersianNumber } from '../../utils/utilities';
import { useCustomers } from '../../contexts/CustomersContext';

function ExpenseTable({ expenses = [] }) {
  const { deleteExpense } = useExpenses();
  const { customers } = useCustomers();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [expense, setExpense] = useState({});
  function handleEdit(id) {
    setExpense(expenses.find((c) => c.id === id));
    setIsModalOpen(true);
  }

  function handleDelete(id) {
    //? needs toast conform
    confirm('آیا هزینه حذف شود؟') ? deleteExpense(id) : '';
  }

  function handleClose() {
    setIsModalOpen(false);
  }
  if (expenses.length === 0) {
    return <NoExpense message='مشتریی وجود ندارد' />;
  }

  return (
    <>
      <table className='w-full'>
        <thead className='bg-slate-50 text-muted'>
          <tr className='border-slate-100 border-b'>
            <th className='px-4 py-3 text-xs text-right'>تاریخ</th>
            <th className='px-4 py-3 text-xs text-right'>نام مشتری</th>
            <th className='px-4 py-3 text-xs text-right'>عنوان هزینه</th>
            <th className='px-4 py-3 text-xs text-right'>تعداد</th>
            <th className='px-4 py-3 text-xs text-right'>قیمت واحد</th>
            <th className='px-4 py-3 text-xs text-right'>قیمت کل</th>
            <th className='px-4 py-3 text-xs text-center'>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr className='hover:bg-slate-50 border-border/30 border-b transition-colors duration-150' key={expense.id}>
              <td className='px-4 py-4 text-sm text-right'>
                {' '}
                {Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(expense.date))}
              </td>
              <td className='px-4 py-4 text-sm text-right'>{getCustomerName(customers, expense.customerId)}</td>
              <td className='px-4 py-4 text-sm text-right'>{expense.title}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(expense.quantity)}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(expense.unitPrice)}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(expense.totalPrice)}</td>
              <td className='px-4 py-4 text-sm text-right'>
                <div className='flex justify-center gap-3'>
                  <button className='p-2 cursor-pointer' onClick={() => handleEdit(expense.id)} title='ویرایش'>
                    <LuPencil size={20} />
                  </button>
                  <button className='p-2 cursor-pointer' onClick={() => handleDelete(expense.id)} title='حذف'>
                    <LuTrash2 size={20} className='text-red-700 hover:text-red-500 transition-colors duration-150' />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal isOpen={isModalOpen} handleClose={handleClose} className='max-w-md'>
        <ExpenseForm editMode expense={expense} handleClose={handleClose} />
      </Modal>
    </>
  );
}

export default ExpenseTable;
