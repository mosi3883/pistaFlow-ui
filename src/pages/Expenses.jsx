import { useState } from 'react';
import { getCustomerName } from '../utils/utilities';
import { useCustomers } from '../contexts/CustomersContext';
import { usePagination } from '../components/hooks/usePagination';
import Pagination from '../components/common/Pagination';
import ExpenseHeader from '../components/expenses/ExpenseHeader';
import ExpenseSearch from '../components/expenses/ExpenseSearch';
import ExpenseTable from '../components/expenses/ExpenseTable';
import { useExpenses } from '../contexts/ExpensesContext';

function Expenses() {
  const [search, setSearch] = useState('');
  const { expenses } = useExpenses();
  const { customers } = useCustomers();

  const searchedExpenses =
    search === ''
      ? expenses
      : expenses.filter(function (expense) {
          return search
            .trim()
            .split(/\s+/)
            .map((i) => getCustomerName(customers, expense.customerId).includes(i) || expense.title.includes(i))
            .every(Boolean);
        });
  console.log(search, searchedExpenses);
  const PER_PAGE = 10;
  const { page, setPage, pageData: displayedExpenses } = usePagination({ data: searchedExpenses, perPage: PER_PAGE });
  function handleSearch(s) {
    setSearch(s);
    setPage(1);
  }
  return (
    <>
      <ExpenseHeader />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست هزینه‌ها</h3>
          <span className='text-muted text-sm'>
            {displayedExpenses.length} هزینه از {expenses.length} هزینه
          </span>
        </div>
        <ExpenseSearch onSearch={handleSearch} />

        <ExpenseTable expenses={displayedExpenses} />
        <div className='flex justify-center items-center mt-2'>
          <Pagination page={page} handlePagination={setPage} allCount={searchedExpenses.length} perPage={PER_PAGE} />
        </div>
      </div>
    </>
  );
}

export default Expenses;
