import { CalendarDays, CircleDollarSign, Clock, Plus, Star, Tag } from 'lucide-react';
import React from 'react';

function Dashboard() {
  const stats = [
    {
      icon: <CircleDollarSign size={24} />,
      title: 'Monthly Statement',
      value: '$4234.50',
      sub: '+8% from last week',
    },
    {
      icon: <CalendarDays size={24} />,
      title: 'Total Bookings',
      value: '156',
      sub: '+18% from last week',
    },
    {
      icon: <Clock size={24} />,
      title: 'Pending Approvals',
      value: '8',
      sub: 'Requires Attention',
    },
    {
      icon: <Star size={24} />,
      title: 'Pending Approvals',
      value: '4.8',
      sub: 'Average Rating',
    },
  ];

  const schedule = [
    {
      initials: 'JD',
      name: 'Hair Cut & Style',
      client: 'John Doe',
      time: '2:00 PM',
      duration: '45 min',
      status: 'Confirmed',
    },
    {
      initials: 'AS',
      name: 'Color Treatment',
      client: 'Alice Smith',
      time: '3:30 PM',
      duration: '90 min',
      status: 'Pending',
    },
    {
      initials: 'MB',
      name: 'Beard Trim',
      client: 'Michael Brown',
      time: '1:15 PM',
      duration: '30 min',
      status: 'Cancelled',
    },
  ];

  return (
    <div className="container-fluid">
      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        {stats.map((card, i) => (
          <div className="col-md-3" key={i}>
            <div className="p-3 text-white stat-card d-flex flex-column justify-content-between h-100">
              <div className="d-flex align-items-center mb-2">
                <div className='inner-stat w-100'>
                    <p className='stat-title mb-2'>{card.title}</p>
                    <div className='stst-main w-100 d-flex align-items-center justify-content-between'>
                        <h5 className="mb-0 stat-value">{card.value}</h5>
                        <div className="me-2 stat-icon">{card.icon}</div> 
                    </div>
                </div>
              </div>
              <p className='stat-desc mb-0 mt-2'>{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Today's Schedule + Messages + Quick Actions */}
      <div className="row g-3">
        {/* Schedule */}
        <div className="col-md-8">
          <div className="custom-card collection-card bg-white">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5>Today's Schedule</h5>
              <button className="button">View All</button>
            </div>

            {schedule.map((item, i) => (
              <div key={i} className="collection-card-item mb-2">
                <div className="d-flex align-items-center">
                  <div className="card-initials d-flex justify-content-center align-items-center me-3">
                    {item.initials}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <div className="text-muted small">{item.client}</div>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                    <div className="d-flex flex-column align-items-end">
                        <div>{item.time}</div>
                        <div className="text-muted small">{item.duration}</div>
                    </div>
                    <p className="collection-status ms-3">{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Messages + Quick Actions */}
        <div className="col-md-4 messages-quick-actions">
          <div className=" custom-card bg-white mb-3">
            <h5 className='d-flex align-items-center justify-content-between'>Messages <span className="">3 new</span></h5>
            <button className="primary-button">View Messages</button>
            <p className="text-muted small mt-2 mb-0">You have new messages from customers</p>
          </div>

          <div className=" custom-card bg-white">
            <h5>Quick Actions</h5>
            <button className="outline-button"><Plus size={18} className='me-2'/> Add New Service</button>
            <button className="outline-button mt-2"> <Tag size={18}  className='me-2'/>  Create Promotion</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
