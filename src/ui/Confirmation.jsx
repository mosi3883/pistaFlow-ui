//! this component is not complete
import { useState } from 'react';
import Button from './Button';
import Modal from './Modal';

function Confirmation({ message, onConfrim, onCancel }) {
  const [isModalOpen, setIsModalOpen] = useState(true);
  return (
    <Modal isOpen={isModalOpen} handleClose={() => setIsModalOpen(false)}>
      <p>{message}</p>
      <Button onClick={onConfrim}>تایید</Button>
      <Button onClick={onCancel} variant='secondary'>
        لغو
      </Button>
    </Modal>
  );
}

export default Confirmation;
