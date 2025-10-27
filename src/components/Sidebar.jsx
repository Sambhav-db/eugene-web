import { Building, CalendarDays, CircleDollarSign, CreditCard, House, Info, LogOut, Megaphone, MessageSquareMore, Package, Settings, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.png';
import { useLocation } from 'react-router-dom';

function Sidebar() {

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar d-flex flex-column bg-white vh-100 p-3" style={{ minWidth: '250px' }}>
      <div className="mb-4 d-flex align-items-center gap-3">
        <img src={Logo} className="" alt="Logo" />
        <div>
            <h6 className='m-0'> Merchant Portal</h6>
            <p className='m-0'>Demo Business</p>
        </div>
      </div>

      <ul className="menu-wrapper nav flex-column gap-1 mb-auto">
        <li className=''><Link className={`menu-item nav-link ${isActive('/') ? 'active' : ''}`} to="/dashboard"> <House size={18} /> Dashboard</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/staff') ? 'active' : ''}`} to="/staff"> <House size={18} /> Staff</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/business-profile') ? 'active' : ''}`} to="/business-profile"> <Building size={18} /> Business Profile</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/my-services') ? 'active' : ''}`} to="/my-services"> <Package size={18} /> My Services</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/bookings') ? 'active' : ''}`} to="/bookings"> <CalendarDays size={18} /> Bookings</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/messages') ? 'active' : ''}`} to="/messages"> <MessageSquareMore size={18} /> Messages</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/promotions') ? 'active' : ''}`} to="/promotions"> <Megaphone size={18} /> Promotions</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/reviews') ? 'active' : ''}`} to="/reviews"> <Star size={18} /> Reviews</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/payout') ? 'active' : ''}`} to="/payout"> <CreditCard size={18} /> Payout</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/statement') ? 'active' : ''}`} to="/statement"> <CircleDollarSign size={18} /> Statement</Link></li>
        <li><Link className={`menu-item nav-link ${isActive('/settings') ? 'active' : ''}`} to="/settings"> <Settings size={18} /> Settings</Link></li>
        {/* Add more links here */}
      </ul>

      <div className="sidebar-buttons d-flex flex-column gap-2 mt-auto">
         <Link to="/"><button className="signout-btn"><LogOut size={18} /> Signout</button></Link>
        <button className="retrive-btn"><Info size={18} /> Retrieve my information</button>
      </div>
    </div>
  );
}

export default Sidebar;