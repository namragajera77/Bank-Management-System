import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { TransferPage } from './pages/TransferPage';
import { RecentTransactionsPage } from './pages/RecentTransactionsPage';
import { AccountsPage } from './pages/AccountsPage';
import { CreateAccountPage } from './pages/CreateAccountPage';
import { AdminCustomersPage } from './pages/AdminCustomersPage';
import { LoansPage } from './pages/LoansPage';
import { InvestmentsPage } from './pages/InvestmentsPage';
import { BillsPage } from './pages/BillsPage';
import { ApplyLoanPage } from './pages/ApplyLoanPage';
import { ProfilePage } from './pages/ProfilePage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/transactions" element={<TransferPage />} />
      <Route path="/recent-transactions" element={<RecentTransactionsPage />} />
      <Route path="/accounts" element={<AccountsPage />} />
      <Route path="/create-account" element={<CreateAccountPage />} />
      <Route path="/loans" element={<LoansPage />} />
      <Route path="/apply-loan" element={<ApplyLoanPage />} />
      <Route path="/investments" element={<InvestmentsPage />} />
      <Route path="/bills" element={<BillsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/admin/customers" element={<AdminCustomersPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}