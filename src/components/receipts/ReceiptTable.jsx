import { LuPencil, LuTrash2 } from 'react-icons/lu';

function ReceiptTable({ receipts = [] }) {
  return (
    <>
      <table className='w-full'>
        <thead className='bg-slate-50 text-muted'>
          <tr className='border-slate-100 border-b'>
            <th className='px-4 py-3 text-xs text-right'>نام مشتری</th>
            <th className='px-4 py-3 text-xs text-right'>شماره تلفن</th>
            <th className='px-4 py-3 text-xs text-center'>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {receipts.map((receipt) => (
            <tr className='hover:bg-slate-50 border-border/30 border-b transition-colors duration-150' key={receipt.id}>
              <td className='px-4 py-4 text-sm text-right'>{receipt.name}</td>
              <td className='px-4 py-4 text-sm text-right' dir='ltr'>
                {receipt.phone}
              </td>
              <td className='px-4 py-4 text-sm text-right'>
                <div className='flex justify-center gap-3'>
                  <button className='p-2 cursor-pointer' onClick={() => handleEdit(receipt.id)}>
                    <LuPencil size={20} />
                  </button>
                  <button className='p-2 cursor-pointer' onClick={() => handleDelete(receipt.id)}>
                    <LuTrash2 size={20} className='text-red-700 hover:text-red-500 transition-colors duration-150' />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ReceiptTable;
