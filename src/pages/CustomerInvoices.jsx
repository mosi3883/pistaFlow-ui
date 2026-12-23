//import SelectCustomer from '../components/common/SelectCustomer';
import { useState } from 'react';
import InvoiceDetail from '../components/customer-invoices/InvoiceDetail';
import InvoiceForm from '../components/customer-invoices/InvoiceForm';
import InvoiceHeader from '../components/customer-invoices/InvoiceHeader';

function CustomerInvoices() {
  const [customerId, setCustomerId] = useState();
  const [hasDetail, setHasDetail] = useState(false);
  function onFormSubmit(data) {
    setCustomerId(+data.customerId);
    setHasDetail(false); //! need fix
  }
  return (
    <>
      <InvoiceHeader />
      <div className=' max-w-md px-1 py-2'>
        <InvoiceForm onFormSubmit={onFormSubmit} />
      </div>

      {customerId && (
        <div className='bg-white mx-auto px-3 mt-4 py-4 border border-border rounded-xl  overflow-hidden'>
          <InvoiceDetail customerId={customerId} hasDetail={hasDetail} />
        </div>
      )}
    </>
  );
}

export default CustomerInvoices;
