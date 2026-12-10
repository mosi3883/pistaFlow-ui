import { LuReceiptText } from 'react-icons/lu';

function NoReceipt({ message }) {
  return (
    <div className='flex flex-col items-center p-5'>
      <LuReceiptText size={32} className='text-gray-600' />
      <p className='font-bold text-xl'>دریافتی پیدا نشد</p>
      <p className='text-muted text-sm'>{message}</p>
    </div>
  );
}

export default NoReceipt;
