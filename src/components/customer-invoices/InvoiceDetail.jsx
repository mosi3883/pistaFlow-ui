import { useDeliveries } from '../../contexts/DeliveriesContext';
import { useExpenses } from '../../contexts/ExpensesContext';
import { getDeliveriesByCustomer, getPersianNumber } from '../../utils/utilities';

function InvoiceDetail({ customerId, hasDetail = false }) {
  const { deliveries } = useDeliveries();
  const { expenses } = useExpenses();

  const customerDeliveries = deliveries.filter((delivery) => delivery.customerId === customerId);
  //!  check if all customerDeliveries having tareWeight
  const customerExpenses = expenses.filter((expense) => expense.customerId === customerId);
  console.log(customerDeliveries, customerExpenses);
  const displayedDeliveries = hasDetail
    ? customerDeliveries
    : [{ netWeight: getDeliveriesByCustomer(deliveries, customerId) }];
  console.log(displayedDeliveries);
  const customerDeliveryPrice = 12000;
  return (
    <>
      <table className='w-full'>
        <thead className='bg-slate-50 text-muted'>
          <tr className='border-slate-100 border-b'>
            <th className='px-4 py-3 text-xs text-right'>عنوان</th>
            <th className='px-4 py-3 text-xs text-right'>تعداد/کیلو</th>
            <th className='px-4 py-3 text-xs text-right'>قیمت واحد</th>
            <th className='px-4 py-3 text-xs text-right'>قیمت کل</th>
          </tr>
        </thead>
        <tbody>
          {displayedDeliveries.map((delivery) => (
            <tr
              className='hover:bg-slate-50 border-border/30 border-b transition-colors duration-150'
              key={delivery.id}
            >
              <td className='px-4 py-4 text-sm text-right'>
                {delivery.code ? `فراوری کد ${getPersianNumber(delivery.code)}` : 'فراوری کلی پسته'}
              </td>

              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(delivery.netWeight)}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(customerDeliveryPrice)}</td>
              <td className='px-4 py-4 text-sm text-right'>
                {getPersianNumber(customerDeliveryPrice * delivery.netWeight)}
              </td>
            </tr>
          ))}
          {customerExpenses.map((expense) => (
            <tr className='hover:bg-slate-50 border-border/30 border-b transition-colors duration-150' key={expense.id}>
              <td className='px-4 py-4 text-sm text-right'>{expense.title}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(expense.quantity)}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(expense.unitPrice)}</td>
              <td className='px-4 py-4 text-sm text-right'>{getPersianNumber(expense.totalPrice)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default InvoiceDetail;
