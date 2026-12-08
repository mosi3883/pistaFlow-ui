import { LuPencil, LuTrash2 } from 'react-icons/lu';
import { useDeliveries } from '../../contexts/DeliveriesContext';
import Button from '../../ui/Button';
import { getCustomerName } from '../../utils/utilities';
import { useCustomers } from '../../contexts/CustomersContext';

function DeliveryTable({ showLatest = false }) {
  const { deliveries, deleteDelivery } = useDeliveries();
  const { customers } = useCustomers();
  let displayedDeliveries = showLatest
    ? deliveries
        .slice()
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5)
    : deliveries.sort((a, b) => new Date(b.date) - new Date(a.date));
  function handleDelete(id) {
    //? needs toast conform
    confirm('آیا ورودی حذف شود؟') ? deleteDelivery(id) : '';
  }
  return (
    <>
      <table className='w-full'>
        <thead className='bg-slate-50 text-muted'>
          <tr className='border-slate-100 border-b'>
            <th className='px-4 py-3 text-xs text-right'>تاریخ</th>
            <th className='px-4 py-3 text-xs text-right'>کد</th>
            <th className='px-4 py-3 text-xs text-right'>نام مشتری</th>
            <th className='px-4 py-3 text-xs text-right'>نوع پسته</th>
            {showLatest ? (
              ''
            ) : (
              <>
                <th className='px-4 py-3 text-xs text-right'>وزن پر</th>
                <th className='px-4 py-3 text-xs text-right'>وزن خالی</th>
              </>
            )}
            <th className='px-4 py-3 text-xs text-right'>وزن خالص</th>
            {showLatest ? '' : <th className='px-4 py-3 text-xs text-center'>عملیات</th>}
          </tr>
        </thead>
        <tbody>
          {displayedDeliveries.map((delivery) => (
            <tr
              className='hover:bg-slate-50 border-border/30 border-b transition-colors duration-150'
              key={delivery.id}
            >
              <td className='px-4 py-4 text-sm text-right'>
                {Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(delivery.date))}
              </td>
              <td className='px-4 py-4 text-sm text-right'>{delivery.code}</td>
              <td className='px-4 py-4 text-sm text-right'>{getCustomerName(customers, delivery.userId)}</td>
              <td className='px-4 py-4 text-sm text-right'>{delivery.pistaType}</td>
              {showLatest ? (
                ''
              ) : (
                <>
                  <td className='px-4 py-4 text-sm text-right'>
                    {Intl.NumberFormat('fa-IR').format(delivery.grossWeight)}
                  </td>
                  <td className='px-4 py-4 text-sm text-right'>
                    {delivery.tareWeight != null ? Intl.NumberFormat('fa-IR').format(delivery.tareWeight) : '-'}
                  </td>
                </>
              )}
              <td className='px-4 py-4 text-sm text-right'>
                {' '}
                {delivery.tareWeight != null ? Intl.NumberFormat('fa-IR').format(delivery.netWeight) : '-'}
              </td>
              {showLatest ? (
                ''
              ) : (
                <td className='px-4 py-4 text-sm text-right'>
                  <div className='flex justify-center gap-3'>
                    <Button
                      to={`/deliveries/${delivery.id}`}
                      model='link'
                      variant='basic'
                      size='basic'
                      className='p-2 cursor-pointer'
                    >
                      <LuPencil size={20} />
                    </Button>
                    <button className='p-2 cursor-pointer' onClick={() => handleDelete(delivery.id)}>
                      <LuTrash2 size={20} className='text-red-700 hover:text-red-500 transition-colors duration-150' />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default DeliveryTable;
