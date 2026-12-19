import { Controller, useForm, useWatch } from 'react-hook-form';
import Button from '../../ui/Button';
import { Slide, toast } from 'react-toastify';
import { useExpenses } from '../../contexts/ExpensesContext';
import { LuCalculator, LuCalendarDays, LuScale } from 'react-icons/lu';
import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import 'react-multi-date-picker/styles/colors/green.css';
import SelectCustomer from '../common/SelectCustomer';
import { useCustomers } from '../../contexts/CustomersContext';
function ExpenseForm({ handleClose, editMode = false, expense = {} }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ values: expense });
  const { addExpense, updateExpense } = useExpenses();
  const { customers } = useCustomers();
  const quantity = useWatch({ control, name: 'quantity' });
  const unitPrice = useWatch({ control, name: 'unitPrice' });

  const hasBothWeights =
    quantity != null &&
    quantity !== '' &&
    unitPrice != null &&
    unitPrice !== '' &&
    Number.isFinite(Number(quantity)) &&
    Number.isFinite(Number(unitPrice));

  const totalPrice = hasBothWeights ? Number(quantity) * Number(unitPrice) : null;
  console.log(quantity, unitPrice, totalPrice);
  function onSubmit(data) {
    if (editMode) {
      updateExpense(expense.id, data);
      // onsuccess show 'هزینه با موفقیت بروز شد'
      toast.success('هزینه با موفقیت بروز شد', {
        transition: Slide,
        autoClose: 2500,
        position: 'top-center',
      });
      // on success close the modal
      handleClose();
      // on error show 'خطا در ویرایش هزینه'
      //toast.error('خطا در ویرایش هزینه');
    } else {
      addExpense(data);
      // onsuccess show 'هزینه با موفقیت اضافه شد'
      toast.success('هزینه با موفقیت اضافه شد', {
        transition: Slide,
        autoClose: 2500,
        position: 'top-center',
      });
      // on success close the modal
      handleClose();
      // on error show 'خطا در ساخت هزینه'
      //toast('خطا در ساخت هزینه');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='flex justify-between gap-4 mb-4'>
        <div className='flex flex-col gap-2 mb-4 w-full'>
          <label htmlFor='date' className='flex items-center gap-0.5 font-semibold text-base'>
            <LuCalendarDays size={18} />
            <span>تاریخ</span>
            {errors.date ? <span className='text-red-600 text-xs'>({errors.date?.message})</span> : ''}
          </label>
          <Controller
            name='date'
            control={control}
            rules={{
              required: 'تاریخ ورود را انتخاب کنید',
            }}
            render={({ field }) => (
              <DatePicker
                value={field.value}
                onChange={field.onChange}
                calendar={persian}
                locale={persian_fa}
                calendarPosition='bottom-right'
                className='green'
                inputClass='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors'
                placeholder='تاریخ را انتخاب کنید'
              />
            )}
          />
        </div>
      </div>
      <div className='flex flex-col gap-2 mb-4'>
        <SelectCustomer
          customers={customers}
          registration={register('customerId', { required: 'مشتری رو انتخاب کنید', valueAsNumber: true })}
          error={errors.customerId}
        />
      </div>
      <div className='flex flex-col gap-2 mb-4'>
        <label htmlFor='title' className='text-sm'>
          عنوان
          {errors.title ? <span className='text-red-600 text-xs'>({errors.title?.message})</span> : ''}
        </label>

        <input
          id='title'
          type='text'
          className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full text-sm transition-colors'
          placeholder='عنوان را وارد کنید'
          autoComplete='off'
          {...register('title', {
            required: 'عنوان را وارد کنید!',
            type: String,
          })}
        />
      </div>
      <div className='flex justify-between mb-4 gap-1'>
        <div className='flex flex-col gap-2 w-1/5'>
          <label htmlFor='quantity' className='flex items-center gap-0.5 font-semibold text-base'>
            <LuScale size={18} />
            <span>تعداد</span>
            {errors.quantity ? <span className='text-red-600 text-xs'>({errors.quantity?.message})</span> : ''}
          </label>

          <input
            id='quantity'
            type='number'
            className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors'
            placeholder='تعداد  را وارد کنید'
            autoComplete='off'
            {...register('quantity', {
              required: 'تعداد را وارد کنید!',
              valueAsNumber: true,
            })}
            min='0'
          />
        </div>
        <div className='flex flex-col gap-2 w-2/5'>
          <label htmlFor='unitPrice' className='flex items-center gap-0.5 font-semibold text-base'>
            <LuScale size={18} />
            <span>قیمت واحد</span>
            {errors.unitPrice ? <span className='text-red-600 text-xs'>({errors.unitPrice?.message})</span> : ''}
          </label>

          <input
            id='unitPrice'
            type='number'
            className='block px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors'
            placeholder='قیمت واحد را وارد کنید'
            autoComplete='off'
            {...register('unitPrice', {
              valueAsNumber: true,
              validate: (value) => {
                if (value == null || Number.isNaN(value)) return true;

                return false;
              },
            })}
            min='0'
          />
        </div>

        <div className='flex flex-col gap-2 w-2/5'>
          <label htmlFor='totalPrice' className='flex items-center gap-0.5 font-semibold text-base'>
            <span className='flex items-center gap-0.5 font-semibold text-base'>
              <LuCalculator size={18} />
              <span>قیمت کل</span>
            </span>
          </label>

          <input
            id='totalPrice'
            type='text'
            disabled
            className='block disabled:bg-slate-200 px-3 py-3 border border-border focus:border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 w-full h-10 text-sm transition-colors disabled:cursor-not-allowed'
            value={totalPrice === null ? 'ورودی ها تکمیل نیست' : totalPrice <= 0 ? 'ورودی اشتباه' : `${totalPrice}`}
          />
        </div>
      </div>

      <div className='flex gap-2 mt-6'>
        <Button type='button' variant='secondary' onClick={() => {}}>
          پاک کردن
        </Button>
        <Button type='submit' variant='primary'>
          {editMode ? 'ویرایش هزینه' : 'افزودن هزینه'}
        </Button>
      </div>
    </form>
  );
}

export default ExpenseForm;
