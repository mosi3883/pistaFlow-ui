import { LuUserRound } from 'react-icons/lu';

function SelectCustomer({ customers = [], registration, error, size = 'md' }) {
  return (
    <>
      <label
        htmlFor='customer'
        className={`flex items-center gap-0.5 font-semibold ${size === 'sm' ? 'text-sm' : 'text-base'}`}
      >
        <LuUserRound size={18} />
        <span>انتخاب مشتری</span>
        {error ? <span className='text-red-600 text-xs'>({error?.message})</span> : ''}
      </label>

      <select
        id='customer'
        defaultValue=''
        className={`block ${size === 'sm' ? 'px-1 py-1 text-sm' : 'px-3 py-2 h-10'}  border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full  text-sm transition-colors`}
        {...registration}
      >
        <option value='' disabled>
          مشتری رو انتخاب کنید
        </option>
        {customers.map((customer) => (
          <option value={customer.id} key={customer.id}>
            {customer.name}
          </option>
        ))}
      </select>
    </>
  );
}

export default SelectCustomer;
