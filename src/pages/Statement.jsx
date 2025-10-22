import { Download, Eye, Plus, SquarePen, Trash2 } from 'lucide-react';
import React from 'react';

function Statement() {

    const demoStatement = [
        { month: 'Sept 2025', date: 'Oct 1 2025', earning: '12450', booking:'88', status:'paid'},
        { month: 'Aug 2025', date: 'Sept 1 2025', earning: '22450', booking:'78', status:'paid'  },
        { month: 'July 2025', date: 'Aug 1 2025', earning: '123155', booking:'45', status:'unpaid'  },
    ];

  const stats = [
    {
      title: 'Total Statement',
      value: '3',
      sub: 'Available',
    },
    {
      title: 'Total Earnings',
      value: '$42341.50',
      sub: 'All Time Earning',
    },
    {
      title: 'Total Bookings',
      value: '3',
      sub: 'All Time Bookings',
    },
  ];

  return (
    <div className="container">

        {/* Header */}
      <div className="">
          <h2>Monthly Statement</h2>
          <p>View and Download your monthly finical statement</p>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        {stats.map((card, i) => (
          <div className="col-md-4" key={i}>
            <div className="p-3 text-white stat-card d-flex flex-column justify-content-between h-100">
              <div className="d-flex align-items-center mb-2">
                <div className='inner-stat w-100'>
                    <p className='stat-title mb-2'>{card.title}</p>
                    <div className='stst-main w-100 d-flex align-items-center justify-content-between'>
                        <h5 className="mb-0 stat-value">{card.value}</h5>
                        {/* <div className="me-2 stat-icon">{card.icon}</div>  */}
                    </div>
                </div>
              </div>
              <p className='stat-desc mb-0 mt-2'>{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

    {/* Card: Services Table */}
      <div className="custom-card statement-table bg-white">
        <div className="card-body">
            <h5 className="card-title mb-3">Your Monthly Statement</h5>
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead className="table-light">
                <tr>
                  <th>Month</th>
                  <th>Statement Date</th>
                  <th>Total Earning’s</th>
                  <th>Total Bookings</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {demoStatement.map(statement => (
                  <tr key={statement.id}>
                    <td>{statement.month}</td>
                    <td>{statement.date}</td>
                    <td>$ {statement.earning}</td>
                    <td>{statement.booking}</td>
                    <td>
                        <div className={statement.status.toLowerCase()}>{statement.status}
                        </div>
                    </td>
                    <td>
                      <button className="btn"><Eye size={18} /></button>
                      <button className="btn"><Download size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Statement;