import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Footer from './components/Footer';
import Staff from './pages/Staff';
import BusinessProfile from './pages/BusinessProfile';
import MyService from './pages/MyServices';
import Setting from './pages/Settings';
import Statement from './pages/Statement';
import Payout from './pages/Payout';
import LoginPage from './Login/LoginPage';
import SignupLayout from './Signup/SignupLayout';
import PersonalDetailsSettings from './pages/PersonalDetailsSettings';
import BusinessDetailsSettings from './pages/BusinessDetailsSettings';


function AppLayout() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Header />
        <div className="p-3">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/business-profile" element={<BusinessProfile />} />
            <Route path="/my-services" element={<MyService />} />
            <Route path="/settings" element={<Setting />} />
                <Route path="/settings/personal-details" element={<PersonalDetailsSettings />} />
                <Route path="/settings/business-details" element={<BusinessDetailsSettings />} /> 

            <Route path="/statement" element={<Statement />} />
            <Route path="/payout" element={<Payout />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupLayout />} />

        {/* Main layout routes */}
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </Router>
  );
}

export default App;