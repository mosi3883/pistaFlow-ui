import { useState } from 'react';
import CustomerHeader from '../components/customers/CustomerHeader';
import CustomerSearch from '../components/customers/CustomerSearch';
import CustomerTable from '../components/customers/CustomerTable';
import { useCustomers } from '../contexts/CustomersContext';

function Customers() {
  const [search, setSearch] = useState('');
  const { customers } = useCustomers();

  const displayedCustomers =
    search === ''
      ? customers
      : customers.filter(function (customer) {
          return search
            .trim()
            .split(/\s+/)
            .map((i) => customer.name.includes(i) || customer.phone.includes(i))
            .every(Boolean);
        });

  return (
    <>
      <CustomerHeader />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست مشتریان</h3>
          <span className='text-muted text-sm'>
            {displayedCustomers.length} مشتری از {customers.length}مشتری
          </span>
        </div>
        <CustomerSearch onSearch={setSearch} />

        <CustomerTable customers={displayedCustomers} />
      </div>
    </>
  );
}

export default Customers;
