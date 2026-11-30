import { useState } from 'react';
import CustomerHeader from '../components/customers/CustomerHeader';
import CustomerSearch from '../components/customers/CustomerSearch';
import CustomerTable from '../components/customers/CustomerTable';
const initCustomers = [
  { id: 1, name: 'محمد احمدی', phone: '09123658701' },
  { id: 2, name: 'علی رضایی', phone: '09123658702' },
  { id: 3, name: 'حسین محمدی', phone: '09123658703' },
  { id: 4, name: 'رضا کریمی', phone: '09123658704' },
  { id: 5, name: 'مهدی حسینی', phone: '09123658705' },
  { id: 6, name: 'احمد مرادی', phone: '09123658706' },
  { id: 7, name: 'مجید عباسی', phone: '09123658707' },
  { id: 8, name: 'حسن جعفری', phone: '09123658708' },
  { id: 9, name: 'امیر قاسمی', phone: '09123658709' },
  { id: 10, name: 'جواد موسوی', phone: '09123658710' },
  { id: 11, name: 'عباس اکبری', phone: '09123658711' },
  { id: 12, name: 'سعید صادقی', phone: '09123658712' },
  { id: 13, name: 'ناصر حیدری', phone: '09123658713' },
  { id: 14, name: 'کریم رستمی', phone: '09123658714' },
  { id: 15, name: 'بهرام شریفی', phone: '09151723615' },
  { id: 16, name: 'فرهاد رحیمی', phone: '09151723616' },
  { id: 17, name: 'حامد سلیمانی', phone: '09151723617' },
  { id: 18, name: 'مسعود نادری', phone: '09151723618' },
  { id: 19, name: 'امین فلاحی', phone: '09151723619' },
  { id: 20, name: 'یوسف محمودی', phone: '09151723620' },
  { id: 21, name: 'مصطفی نوروزی', phone: '09151723621' },
  { id: 22, name: 'اسماعیل کریمی', phone: '09151723622' },
  { id: 23, name: 'اکبر ابراهیمی', phone: '09151723623' },
  { id: 24, name: 'داوود شمس', phone: '09151723624' },
  { id: 25, name: 'محمود صالحی', phone: '09151723625' },
  { id: 26, name: 'پرویز کاظمی', phone: '09151723626' },
  { id: 27, name: 'آرش محمدی', phone: '09151723627' },
  { id: 28, name: 'بابک احمدی', phone: '09151723628' },
  { id: 29, name: 'شهرام رضوانی', phone: '09151723629' },
  { id: 30, name: 'مجتبی حاتمی', phone: '09151723630' },
  { id: 31, name: 'علیرضا یوسفی', phone: '09151723631' },
  { id: 32, name: 'حبیب‌الله محمدی', phone: '09151723632' },
  { id: 33, name: 'مهدی رفیعی', phone: '09331478533' },
  { id: 34, name: 'حمیدرضا کمالی', phone: '09331478534' },
  { id: 35, name: 'سیدجواد حسینی', phone: '09331478535' },
  { id: 36, name: 'رضا نیک‌نام', phone: '09331478536' },
  { id: 37, name: 'علی‌اکبر باقری', phone: '09331478537' },
  { id: 38, name: 'مرتضی شاکری', phone: '09331478538' },
  { id: 39, name: 'حسن امیری', phone: '09331478539' },
  { id: 40, name: 'محمدرضا کاظمی', phone: '09331478540' },
  { id: 41, name: 'جلال احمدی', phone: '09331478541' },
  { id: 42, name: 'بهنام رجبی', phone: '09331478542' },
  { id: 43, name: 'سعید اسدی', phone: '09331478543' },
  { id: 44, name: 'حسین اکبری', phone: '09331478544' },
  { id: 45, name: 'علی‌اصغر رضایی', phone: '09331478545' },
  { id: 46, name: 'فرامرز عبادی', phone: '09331478546' },
  { id: 47, name: 'امیرحسین صالحی', phone: '09331478547' },
  { id: 48, name: 'محمود جعفری', phone: '09331478548' },
  { id: 49, name: 'محسن حیدری', phone: '09331478549' },
  { id: 50, name: 'سجاد مرادی', phone: '09331478550' },
];
function Customers() {
  const [customers, setCustomers] = useState(initCustomers);
  const [search, setSearch] = useState('');
  function addCustomer(customer) {
    setCustomers((prevCustomers) => {
      const nextId = Math.max(0, ...prevCustomers.map((c) => c.id + 1));
      return [...prevCustomers, { id: nextId, ...customer }];
    });
    // const AllIds = customers.map((customer) => customer.id);
    // setCustomers((customers) => [...customers, { id: Math.max(...AllIds) + 1, ...customer }]);
  }
  function updateCustomer(id, customer) {
    setCustomers((customers) => customers.map((c) => (c.id !== id ? c : { ...c, ...customer })));
  }

  function deleteCustomer(id) {
    setCustomers((customers) => customers.filter((customer) => customer.id !== id));
  }

  const displayedCustomers = customers.filter(function (customer) {
    return search
      .trim()
      .split(/\s+/)
      .map((i) => customer.name.includes(i) || customer.phone.includes(i))
      .every(Boolean);
  });

  return (
    <>
      <CustomerHeader addCustomer={addCustomer} updateCustomer={updateCustomer} />
      <div className='bg-white  border border-border rounded-xl  overflow-hidden'>
        <div className='flex justify-between items-center p-5 border-slate-100 border-b'>
          <h3 className='font-semibold text-heading'>لیست مشتریان</h3>
          <span className='text-muted text-sm'>{displayedCustomers.length} مشتری</span>
        </div>
        <CustomerSearch onSearch={setSearch} />

        <CustomerTable customers={displayedCustomers} onUpdate={updateCustomer} onDelete={deleteCustomer} />
      </div>
    </>
  );
}

export default Customers;
