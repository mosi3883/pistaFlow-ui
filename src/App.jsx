import { Route, Routes } from 'react-router';
import AppLayout from './ui/AppLayout';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import CreateDelivery from './pages/CreateDelivery';
import Deliveries from './pages/Deliveries';
import { DeliveriesProvider } from './contexts/DeliveriesContext';
import { CustomersProvider } from './contexts/CustomersContext';
import EditDelivery from './pages/EditDelivery';
import Receipts from './pages/Receipts';
import { ReceiptsProvider } from './contexts/ReceiptsContext';
import Expenses from './pages/Expenses';
import { ExpensesProvider } from './contexts/ExpensesContext';
import CustomerInvoices from './pages/CustomerInvoices';

function App() {
  return (
    <CustomersProvider>
      <DeliveriesProvider>
        <ReceiptsProvider>
          <ExpensesProvider>
            <Routes>
              <Route element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path='/customers' element={<Customers />} />
                <Route path='/deliveries' element={<Deliveries />} />
                <Route path='/deliveries/new' element={<CreateDelivery />} />
                <Route path='/deliveries/:id' element={<EditDelivery />} />
                <Route path='/receipts' element={<Receipts />} />
                <Route path='/expenses' element={<Expenses />} />
                <Route path='/customer-invoices' element={<CustomerInvoices />} />
                <Route path='/checks' element={<p>مدیریت چک ها</p>} />
                <Route path='/reports' element={<p>گزارش‌ها</p>} />
                <Route path='/settings' element={<p>تنظیمات</p>} />
              </Route>
            </Routes>
          </ExpensesProvider>
        </ReceiptsProvider>
      </DeliveriesProvider>
    </CustomersProvider>
  );
}

export default App;
