import Button from '../../ui/Button';

function DeliveryHeader() {
  return (
    <header className='flex justify-between items-center mb-6'>
      <div>
        <h2 className='mb-2 font-semibold text-heading text-2xl'>ورودی‌های پسته</h2>
        <p className='text-muted text-sm'>مدیریت پسته های ورودی کارخانه</p>
      </div>
      <Button model='link' to='/deliveries/new' variant='primary'>
        + ورودی پسته جدید
      </Button>
    </header>
  );
}

export default DeliveryHeader;
