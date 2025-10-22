import { Plus, SquarePen, Trash2 } from 'lucide-react';
import React from 'react';

function MyService() {

    const demoServices = [
        { id: 'HO-123', name: 'Home Cleaning', category: 'Home', price:'20', duration:'30', bookings:'12', status:'Active', availability: 'Available' },
        { id: 'HO-132', name: 'Pet Walking', category: 'pet', price:'40', duration:'22', bookings:'22', status:'Inactive', availability: 'Available' },
        { id: 'HO-321', name: 'Massage', category: 'health', price:'14', duration:'45', bookings:'3', status:'Active', availability: 'Not Available' },
    ];

  const stats = [
    {
      title: 'Active Service',
      value: '3',
      sub: 'Current Available',
    },
    {
      title: 'Average  Price',
      value: '$30',
      sub: 'Per Service',
    },
    {
      title: 'Total Bookings',
      value: '13',
      sub: 'All Time',
    },
    {
      title: 'Category',
      value: '3',
      sub: 'Service Type',
    },
  ];

  return (
    <div className="container">

        {/* Header */}
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2>My Services</h2>
          <p>Manage your business information and customize your profile</p>
        </div>
        <button className="primary-button"><Plus size={18}/>Add Service</button>
      </div>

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
      <div className="custom-card service-table bg-white">
        <div className="card-body">
            <h5 className="card-title">Your Service</h5>
            <p className="card-text">Manage your Service Listings and Pricing</p>
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead className="table-light">
                <tr>
                  <th>Service ID</th>
                  <th>Service Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Duration</th>
                  <th>Bookings</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {demoServices.map(service => (
                  <tr key={service.id}>
                    <td># {service.id}</td>
                    <td>{service.name}</td>
                    <td>{service.category}</td>
                    <td>$ {service.price}</td>
                    <td>{service.duration} mins</td>
                    <td>{service.bookings}</td>
                    <td>
                        <div className={service.status.toLowerCase()}>{service.status}
                        </div>
                    </td>
                    <td>
                      <button className="btn"><SquarePen size={18} /></button>
                      <button className="btn"><Trash2 size={18} /></button>
                      <button className="btn btn-outline-secondary">Disable</button>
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

export default MyService;