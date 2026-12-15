import Pagination from '../components/common/Pagination';
import DeliveryHeader from '../components/deliveries/DeliveryHeader';
import DeliveryTable from '../components/deliveries/DeliveryTable';
import { usePagination } from '../components/hooks/usePagination';
import { useDeliveries } from '../contexts/DeliveriesContext';

function Deliveries() {
  const { deliveries } = useDeliveries();
  const PER_PAGE = 10;
  const { page, setPage, pageData: displayedDeliveries } = usePagination({ data: deliveries, perPage: PER_PAGE });
  return (
    <>
      <DeliveryHeader />
      <div className='bg-white border border-border rounded-xl overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست ورودی ها</h3>
          <span className='text-muted text-sm'>{deliveries.length} عدد ورودی</span>
        </div>

        <DeliveryTable displayedDeliveries={displayedDeliveries} />
        <Pagination page={page} handlePagination={setPage} allCount={deliveries.length} perPage={PER_PAGE} />
      </div>
    </>
  );
}

export default Deliveries;
