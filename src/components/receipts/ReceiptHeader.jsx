import { useState } from 'react';
import Button from '../../ui/Button';
import Modal from '../../ui/Modal';
import ReceiptForm from './ReceiptForm';

function ReceiptHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  function handleClose() {
    setIsModalOpen(false);
  }
  return (
    <header className='flex justify-between items-center mb-6'>
      <div>
        <h2 className='mb-2 font-semibold text-heading text-2xl'>دریافتی‌ها</h2>
        <p className='text-muted text-sm'>مدیریت اطلاعات دریافتی‌های کارخانه</p>
      </div>
      <Button variant='primary' onClick={() => setIsModalOpen(true)}>
        + دریافتی جدید
      </Button>
      <Modal isOpen={isModalOpen} handleClose={handleClose} className='max-w-md'>
        <h3 className='mb-4 font-semibold text-heading'>افزودن دریافتی</h3>
        <ReceiptForm handleClose={handleClose} />
      </Modal>
    </header>
  );
}

export default ReceiptHeader;
