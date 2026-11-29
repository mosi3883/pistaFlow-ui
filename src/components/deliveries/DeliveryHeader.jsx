import { useState } from 'react';
import Button from '../../ui/Button';
import Modal from '../../ui/Modal';
import DeliveryForm from './DeliveryForm';

function DeliveryHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  function handleClose() {
    setIsModalOpen(false);
  }

  function addDelivery() {
    //
  }
  return (
    <header className='flex justify-between items-center mb-6'>
      <div>
        <h2 className='mb-2 font-semibold text-heading text-2xl'>ورودی‌های پسته</h2>
        <p className='text-muted text-sm'>مدیریت پسته های ورودی کارخانه</p>
      </div>
      <Button variant='primary' onClick={() => setIsModalOpen(true)}>
        + ورودی پسته جدید
      </Button>
      <Modal isOpen={isModalOpen} handleClose={handleClose} className='max-w-2xl'>
        <h3 className='mb-4 font-semibold text-heading'>افزودن ورودی جدید</h3>
        <DeliveryForm handleClose={handleClose} onCreate={addDelivery} />
      </Modal>
    </header>
  );
}

export default DeliveryHeader;
