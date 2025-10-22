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

function App() {
  return (
    <Router>
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1">
          <Header />
          <div className="p-3">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/business-profile" element={<BusinessProfile />} />
              <Route path="/my-services" element={<MyService />} />
              <Route path="/settings" element={<Setting />} />
              <Route path="/statement" element={<Statement />} />
              <Route path="/payout" element={<Payout />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;