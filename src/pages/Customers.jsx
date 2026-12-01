import { useState } from 'react';
import CustomerHeader from '../components/customers/CustomerHeader';
import CustomerSearch from '../components/customers/CustomerSearch';
import CustomerTable from '../components/customers/CustomerTable';

function Customers() {
  const [customers, setCustomers] = useState(initCustomers);
  const [search, setSearch] = useState('');
  function addCustomer(customer) {
    setCustomers((prevCustomers) => {
      const nextId = Math.max(0, ...prevCustomers.map((c) => c.id)) + 1;

      return [...prevCustomers, { ...customer, id: nextId }];
    });
  }
  function updateCustomer(id, customer) {
    setCustomers((customers) => customers.map((c) => (c.id !== id ? c : { ...c, ...customer })));
  }

  function deleteCustomer(id) {
    setCustomers((customers) => customers.filter((customer) => customer.id !== id));
  }

  const displayedCustomers = customers.filter(function (customer) {
    return search
      .trim()
      .split(/\s+/)
      .map((i) => customer.name.includes(i) || customer.phone.includes(i))
      .every(Boolean);
  });

  return (
    <>
      <CustomerHeader addCustomer={addCustomer} />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست مشتریان</h3>
          <span className='text-muted text-sm'>{displayedCustomers.length} مشتری</span>
        </div>
        <CustomerSearch onSearch={setSearch} />

        <CustomerTable customers={displayedCustomers} onUpdate={updateCustomer} onDelete={deleteCustomer} />
      </div>
    </>
  );
}

export default Customers;
