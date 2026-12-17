import { useState } from 'react';
import Modal from '../../ui/Modal';
import Button from '../../ui/Button';
import ExpenseForm from './ExpenseForm';

function ExpenseHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  function handleClose() {
    setIsModalOpen(false);
  }
  return (
    <header className='flex justify-between items-center mb-6'>
      <div>
        <h2 className='mb-2 font-semibold text-heading text-2xl'>هزینه ها</h2>
        <p className='text-muted text-sm'>مدیریت اطلاعات هزینه ها کارخانه</p>
      </div>
      <Button variant='primary' onClick={() => setIsModalOpen(true)}>
        + هزینه جدید
      </Button>
      <Modal isOpen={isModalOpen} handleClose={handleClose} className='max-w-md'>
        <h3 className='mb-4 font-semibold text-heading'>افزودن هزینه</h3>
        <ExpenseForm handleClose={handleClose} />
      </Modal>
    </header>
  );
}

export default ExpenseHeader;
