import { CalendarDays, CircleArrowOutUpRight, Clock, House, Wallet } from 'lucide-react';
import React from 'react';

const paymentsData = [
  {
    icon: <House size={20} />,
    title: 'Home Cleaning',
    description: 'Home',
    price: '$20',
    date: 'Sept 15, 2025',
    time: ', 02:00 PM',
    duration: '30 min',
  },
{
    icon: <House size={20} />,
    title: 'Home Cleaning',
    description: 'Home',
    price: '$20',
    date: 'Sept 15, 2025',
    time: ', 02:00 PM',
    duration: '30 min',
  },
{
    icon: <House size={20} />,
    title: 'Home Cleaning',
    description: 'Home',
    price: '$20',
    date: 'Sept 15, 2025',
    time: ', 02:00 PM',
    duration: '30 min',
  },
];

function Payout() {
  return (
    <div className="container">
      {/* Page Title Bar */}
      <div className="payout-title-bar mb-3">
        <h4 className="mb-0">Payments</h4>
        <h5 className="mb-0 ">$120</h5>
      </div>

      {/* Payments List */}
      {paymentsData.map((payment, idx) => (
        <div key={idx} className="payout-custom-card mb-3">
          {/* Row 1 */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="d-flex align-items-center gap-3">
              <div className="payout-icon">
                {payment.icon}
              </div>
              <div>
                <h6 className="mb-0">{payment.title}</h6>
                <small className="text-muted">{payment.description}</small>
              </div>
            </div>
            <div className="text-end fw-bold fs-6 text-dark">{payment.price}</div>
          </div>

          {/* Row 2 */}
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex justify-content-around align-items-center gap-5 text-muted small">
                <div className='d-flex justify-content-around align-items-center gap-2'><CalendarDays size={18 }/> {payment.date}, {payment.time} </div>
                <div className='d-flex justify-content-around align-items-center gap-2'><Clock size={18} /> {payment.duration}</div>
            </div>
            <button className="payout-button">View Details <CircleArrowOutUpRight size={15} /> </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Payout;
