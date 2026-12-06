import { useForm } from 'react-hook-form';
import Button from '../../ui/Button';
import { Slide, toast } from 'react-toastify';
import { useCustomers } from '../../contexts/CustomersContext';

function CustomerForm({ handleClose, editMode = false, customer = {} }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ values: customer });
  const { addCustomer, updateCustomer } = useCustomers();
  function onSubmit(data) {
    if (editMode) {
      updateCustomer(customer.id, data);
      // onsuccess show 'کاربر با موفقیت بروز شد'
      toast.success('کاربر با موفقیت بروز شد', {
        transition: Slide,
        autoClose: 2500,
        position: 'top-center',
      });
      // on success close the modal
      handleClose();
      // on error show 'خطا در ویرایش کاربر'
      //toast.error('خطا در ویرایش کاربر');
    } else {
      addCustomer(data);
      // onsuccess show 'کاربر با موفقیت اضافه شد'
      toast.success('کاربر با موفقیت اضافه شد', {
        transition: Slide,
        autoClose: 2500,
        position: 'top-center',
      });
      // on success close the modal
      handleClose();
      // on error show 'خطا در ساخت کاربر'
      //toast('خطا در ساخت کاربر');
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
          defaultValue={customer ? customer?.name : ''}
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
          defaultValue={customer ? customer?.phone : ''}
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

export default CustomerForm;
