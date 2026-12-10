import { useForm } from 'react-hook-form';
import Button from '../../ui/Button';
import { Slide, toast } from 'react-toastify';
import { useReceipts } from '../../contexts/ReceiptsContext';

function ReceiptForm({ handleClose, editMode = false, receipt = {} }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ values: receipt });
  const { addReceipt, updateReceipt } = useReceipts();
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

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='flex flex-col gap-2 mb-4'>
        <label htmlFor='name' className='text-sm'>
          نام و نام خانوادگی
          {errors.name ? <span className='text-red-600 text-xs'>({errors.name?.message})</span> : ''}
        </label>

        <input
          id='name'
          type='text'
          className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full text-sm transition-colors'
          placeholder='نام مشتری را وارد کنید'
          autoComplete='off'
          {...register('name', {
            required: 'نام را وارد کنید!',
            type: String,
          })}
          defaultValue={receipt ? receipt?.name : ''}
        />
      </div>
      <div className='flex flex-col gap-2'>
        <label htmlFor='phone' className='text-sm'>
          شماره تلفن
          {errors.phone ? <span className='text-red-600 text-xs'>({errors.phone?.message})</span> : ''}
        </label>

        <input
          id='phone'
          type='tel'
          className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full text-sm transition-colors'
          placeholder='شماره تلفن مشتری را وارد کنید'
          autoComplete='off'
          defaultValue={receipt ? receipt?.phone : ''}
          {...register('phone', {
            required: 'تلفن را وارد کنید!',
            type: String,
            pattern: {
              value: /^0\d{10}$/,
              message: 'شماره تلفن باید 11 رقمی و با صفر شروع شود',
            },
          })}
        />
      </div>
      <div className='flex gap-2 mt-6'>
        <Button type='button' variant='secondary' onClick={handleClose}>
          انصراف
        </Button>
        <Button type='submit' variant='primary'>
          {editMode ? 'ویرایش مشتری' : 'افزودن مشتری'}
        </Button>
      </div>
    </form>
  );
}

export default ReceiptForm;
