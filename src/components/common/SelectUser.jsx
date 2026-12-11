import { LuUserRound } from 'react-icons/lu';

function SelectUser({ customers, register, errors }) {
  return (
    <>
      <label htmlFor='customer' className='flex items-center gap-0.5 font-semibold text-base'>
        <LuUserRound size={18} />
        <span>انتخاب مشتری</span>
        {errors.userId ? <span className='text-red-600 text-xs'>({errors.userId?.message})</span> : ''}
      </label>

      <select
        id='customer'
        defaultValue=''
        className='block px-3 py-2 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors'
        {...register}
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

export default SelectUser;
