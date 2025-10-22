import { Bell } from "lucide-react";
import UserImg from '../assets/userimg.png';

function Header() {
  return (
    <div className="header d-flex justify-content-end align-items-center p-3 bg-white">
      <div className="me-3 position-relative">
        <div className="notification-icon">
            <Bell size={20} />
        </div>
      </div>
      <div className="welcome-header d-flex align-items-center gap-2">
        <img src={UserImg} className="rounded-circle ms-2" alt="User" />
        <div>
            <p className="me-2 mb-0">Welcome back</p>
            <p className="mb-0">Eugene</p>
        </div>
        
      </div>
    </div>
  );
}

export default Header;