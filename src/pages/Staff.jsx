import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Circle, Eye, UserRoundPlus } from 'lucide-react';
import availableImg from '../assets/available.png';
import notAvailableImg from '../assets/notAvailable.png';

const Staff = () => {
  const demoEmployees = [
    { id: 'HS01', name: 'Maria Lee', email: 'maria@example.com', availability: 'Available' },
    { id: 'HS02', name: 'John Tan', email: 'john@example.com', availability: 'Available' },
    { id: 'HS03', name: 'Sarah Wong', email: 'sarah@example.com', availability: 'Not Available' },
  ];

  return (
    <div className="container">
      {/* Heading & Description */}
      <div className="mb-4">
        <h2>Staff Management</h2>
        <p>Manage employee registrations and monitor their availability.</p>
      </div>

      {/* Card: Register Employee */}
      <div className="custom-card bg-white mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="card-title"><UserRoundPlus /> Register New Employee</h5>
              <p className="text-secondary">Enter employee details to add them to the system.</p>
            </div>
            <button className="primary-button">Register Employee</button>
          </div>

          {/* 2-Column Input Fields */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Employee Email</label>
              <input type="email" className="form-control" placeholder="Enter email" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" placeholder="Enter password" />
            </div>
          </div>
        </div>
      </div>

      {/* Card: Employee Table */}
      <div className="custom-card staff-table bg-white">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Availability</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {demoEmployees.map(emp => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>
                        <img
                            src={emp.availability === 'Available' ? availableImg : notAvailableImg}
                            alt={emp.availability}
                            className="me-2"
                        />
                    {emp.availability}</td>
                    <td>
                      <button className="btn"><Eye /></button>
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
};

export default Staff;
