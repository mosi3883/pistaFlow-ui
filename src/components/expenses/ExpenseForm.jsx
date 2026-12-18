import { Controller, useForm } from 'react-hook-form';
import Button from '../../ui/Button';
import { Slide, toast } from 'react-toastify';
import { useExpenses } from '../../contexts/ExpensesContext';
import { LuCalendarDays } from 'react-icons/lu';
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
                placeholder='تاریخ ورود را انتخاب کنید'
              />
            )}
          />
        </div>
      </div>
      <div className='flex flex-col gap-2 mb-4'>
        <SelectCustomer
          customers={customers}
          registration={register('userId', { required: 'مشتری رو انتخاب کنید', valueAsNumber: true })}
          error={errors.userId}
        />
      </div>

      <div className='flex gap-2 mt-6'>
        <Button type='button' variant='secondary' onClick={() => {}}>
          پاک کردن
        </Button>
        <Button type='submit' variant='primary'>
          {editMode ? 'ویرایش ورودی' : 'افزودن ورودی'}
        </Button>
      </div>
    </form>
  );
}

export default ExpenseForm;
