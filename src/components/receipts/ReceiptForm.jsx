import { useForm } from 'react-hook-form';
import Button from '../../ui/Button';
import { Slide, toast } from 'react-toastify';
import { useReceipts } from '../../contexts/ReceiptsContext';
import { useCustomers } from '../../contexts/CustomersContext';
import { LuUserRound } from 'react-icons/lu';

function ReceiptForm({ handleClose, editMode = false, receipt = {} }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ values: receipt });
  const { addReceipt, updateReceipt } = useReceipts();
  const { customers } = useCustomers();
  function onSubmit(data) {
    if (editMode) {
      updateReceipt(receipt.id, data);
      // onsuccess show 'دریافتی با موفقیت بروز شد'
      toast.success('دریافتی با موفقیت بروز شد', {
        transition: Slide,
        autoClose: 2500,
        position: 'top-center',
      });
      // on success close the modal
      handleClose();
      // on error show 'خطا در ویرایش دریافتی'
      //toast.error('خطا در ویرایش دریافتی');
    } else {
      addReceipt(data);
      // onsuccess show 'دریافتی با موفقیت اضافه شد'
      toast.success('دریافتی با موفقیت اضافه شد', {
        transition: Slide,
        autoClose: 2500,
        position: 'top-center',
      });
      // on success close the modal
      handleClose();
      // on error show 'خطا در ساخت دریافتی'
      //toast('خطا در ساخت دریافتی');
    }
  }
  const paymentMethods = [
    { id: 1, paymentMethod: 'card', persianName: 'کارتخوان' },
    { id: 2, paymentMethod: 'transfer', persianName: 'واریزی' },
    { id: 3, paymentMethod: 'cash', persianName: 'نقدی' },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='flex flex-col gap-2 mb-4'>
        <label htmlFor='customer' className='flex items-center gap-0.5 font-semibold text-base'>
          <LuUserRound size={18} />
          <span>انتخاب مشتری</span>
          {errors.userId ? <span className='text-red-600 text-xs'>({errors.userId?.message})</span> : ''}
        </label>

        <select
          id='customer'
          defaultValue=''
          className='block px-3 py-2 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors'
          {...register('userId', { required: 'مشتری رو انتخاب کنید', valueAsNumber: true })}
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
      </div>
      <div className='flex flex-col gap-2 mb-4'>
        <label htmlFor='paymentMethod' className='flex items-center gap-0.5 font-semibold text-base'>
          <LuUserRound size={18} />
          <span>روش پرداخت</span>
          {errors.paymentMethod ? <span className='text-red-600 text-xs'>({errors.paymentMethod?.message})</span> : ''}
        </label>

        <select
          id='paymentMethod'
          defaultValue=''
          className='block px-3 py-2 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors'
          {...register('paymentMethod', { required: 'روش پرداخت رو انتخاب کنید', valueAsNumber: true })}
        >
          <option value='' disabled>
            روش پرداخت رو انتخاب کنید
          </option>
          {paymentMethods.map((paymentMethod) => (
            <option value={paymentMethod.id} key={paymentMethod.id}>
              {paymentMethod.persianName}
            </option>
          ))}
        </select>
      </div>
      <div className='flex flex-col gap-2'>
        <label htmlFor='amount' className='text-sm'>
          مبلغ
          {errors.amount ? <span className='text-red-600 text-xs'>({errors.amount?.message})</span> : ''}
        </label>

        <input
          id='amount'
          type='number'
          className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full text-sm transition-colors'
          placeholder=' مبلغ دریافتی را وارد کنید'
          autoComplete='off'
          defaultValue={receipt ? receipt?.amount : ''}
          {...register('amount', {
            required: 'مبلغ را وارد کنید!',
            type: String,
          })}
        />
      </div>
      <div className='flex flex-col gap-2 mb-4'>
        <label htmlFor='description' className='text-sm'>
          توضیحات
          {errors.description ? <span className='text-red-600 text-xs'>({errors.description?.message})</span> : ''}
        </label>

        <input
          id='description'
          type='text'
          className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full text-sm transition-colors'
          placeholder='توضیحات را وارد کنید'
          autoComplete='off'
          {...register('description', {
            required: 'توضیحات را وارد کنید!',
            type: String,
          })}
          defaultValue={receipt ? receipt?.description : ''}
        />
      </div>
      <div className='flex gap-2 mt-6'>
        <Button type='button' variant='secondary' onClick={handleClose}>
          انصراف
        </Button>
        <Button type='submit' variant='primary'>
          {editMode ? 'ویرایش دریافتی' : 'افزودن دریافتی'}
        </Button>
      </div>
    </form>
  );
}

export default ReceiptForm;
