import { useParams } from 'react-router';
import DeliveryForm from '../components/deliveries/DeliveryForm';
import { findDelivery } from '../utils/utilities';
import { useDeliveries } from '../contexts/DeliveriesContext';

function EditDelivery() {
  const id = useParams().id;

  const { deliveries } = useDeliveries();
  return (
    <>
      <div className='mb-6'>
        <h2 className='mb-2 font-semibold text-heading text-2xl'>ویرایش ورودی</h2>
        <p className='text-muted text-sm'>مدیریت اطلاعات پسته های ورودی کارخانه</p>
      </div>
      <div className='bg-white mx-auto px-3 py-4 border border-border rounded-xl max-w-2xl overflow-hidden'>
        <DeliveryForm delivery={findDelivery(deliveries, id)} editMode />
      </div>
    </>
  );
}

export default EditDelivery;
