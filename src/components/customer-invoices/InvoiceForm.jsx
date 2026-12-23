import { useForm } from 'react-hook-form';
import SelectCustomer from '../common/SelectCustomer';
import { useCustomers } from '../../contexts/CustomersContext';
import Button from '../../ui/Button';
function InvoiceForm({ onFormSubmit }) {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const { customers } = useCustomers();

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

        <div className='flex gap-2 mt-2'>
          <Button type='submit' variant='primary' size='sm'>
            نمایش صورتحساب
          </Button>
        </div>
      </div>
    </form>
  );
}

export default InvoiceForm;
