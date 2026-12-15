import { useState } from 'react';
import CustomerHeader from '../components/customers/CustomerHeader';
import CustomerSearch from '../components/customers/CustomerSearch';
import CustomerTable from '../components/customers/CustomerTable';
import { useCustomers } from '../contexts/CustomersContext';
import { usePagination } from '../components/hooks/usePagination';
import Pagination from '../components/common/Pagination';

function Customers() {
  const [search, setSearch] = useState('');
  const { customers } = useCustomers();
  const searchedCustomers =
    search === ''
      ? customers
      : customers.filter(function (customer) {
          return search
            .trim()
            .split(/\s+/)
            .map((i) => customer.name.includes(i) || customer.phone.includes(i))
            .every(Boolean);
        });

  const PER_PAGE = 10;
  const { page, setPage, pageData: displayedCustomers } = usePagination({ data: searchedCustomers, perPage: PER_PAGE });

  function handleSearch(s) {
    setSearch(s);
    setPage(1);
  }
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
        <CustomerSearch onSearch={handleSearch} />

        <CustomerTable customers={displayedCustomers} />
        <Pagination page={page} handlePagination={setPage} allCount={searchedCustomers.length} perPage={PER_PAGE} />
      </div>
    </>
  );
}

export default Customers;
