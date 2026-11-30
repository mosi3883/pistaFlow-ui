import { LuUsers } from 'react-icons/lu';

function NoCustomer() {
  return (
    <div className='flex flex-col items-center p-5'>
      <LuUsers size={32} className='text-red-700' />
      <p className='font-bold text-xl'>مشتتری‌ای پیدا نشد</p>
    </div>
  );
}

export default NoCustomer;
