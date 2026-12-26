import { useForm, useWatch } from 'react-hook-form';
import SelectCustomer from '../common/SelectCustomer';
import { useCustomers } from '../../contexts/CustomersContext';
import Button from '../../ui/Button';
function InvoiceForm({ onFormSubmit }) {
  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
  } = useForm();
  const { customers } = useCustomers();
  const customerId = useWatch({ control, name: 'customerId' });

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className='flex items-center gap-2'>
        <div className='flex flex-col gap-2 mb-4 w-64'>
          <SelectCustomer
            customers={customers}
            registration={register('customerId')}
            error={errors.customerId}
            size='sm'
          />
        </div>
        <div className='flex gap-1 items-center'>
          <input type='checkbox' {...register('detail')} id='detail' />
          <label htmlFor='detail'>جزئیات</label>
        </div>
        <div className='flex gap-2'>
          <Button type='submit' variant='primary' size='sm' disabled={customerId < 1}>
            نمایش صورتحساب
          </Button>
        </div>
      </div>
    </form>
  );
}

export default InvoiceForm;
