import DeliveryHeader from '../components/deliveries/DeliveryHeader';
import DeliveryTable from '../components/deliveries/DeliveryTable';
import { useDeliveries } from '../contexts/DeliveriesContext';

function Deliveries() {
  const { deliveries } = useDeliveries();

  return (
    <>
      <DeliveryHeader />
      <div className='bg-white border border-border rounded-xl overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست ورودی ها</h3>
          <span className='text-muted text-sm'>{deliveries.length} عدد ورودی</span>
        </div>

        <DeliveryTable />
      </div>
    </>
  );
}

export default Deliveries;
