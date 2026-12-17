import { LuUsers } from 'react-icons/lu';

function NoExpense({ message }) {
  return (
    <div className='flex flex-col items-center p-5'>
      <LuUsers size={32} className='text-gray-600' />
      <p className='font-bold text-xl'>هزینه‌ای پیدا نشد</p>
      <p className='text-muted text-sm'>{message}</p>
    </div>
  );
}

export default NoExpense;
