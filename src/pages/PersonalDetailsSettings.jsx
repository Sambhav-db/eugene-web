import { ChevronRight, Eye, EyeClosed } from "lucide-react";
import React, { useState } from "react";

export default function PersonalDetailsSettings() {

    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

    const toggleOldPassword = () => {setShowOldPassword(prev => !prev);};
    const toggleNewPassword = () => setShowNewPassword(prev => !prev);

  return (
    <div className="container">
       {/* Breadcrumb */}
      <div className="d-flex align-items-center mb-3 text-muted">
        <p className="mb-0">Settings</p>
        <ChevronRight size={16} className="mx-1" />
        <p className="mb-0 fw-medium text-dark">Personal Information</p>
      </div>
        <div className="custom-card shadow-sm border-0">
            <div className="card-body">
                <h2 className="card-title mb-4">Personal Information  <span className="edit-text cursor-pointer ms-2">Edit</span></h2>

                {/* Personal Information */}
                <div className="row g-3 mb-4 p-4">
                    <div className="col-md-6">
                        <label htmlFor="firstName" className="form-label">
                        First Name
                        </label>
                        <input
                        type="text"
                        className="form-control"
                        id="firstName"
                        placeholder="John"
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="lastName" className="form-label">
                        Last Name
                        </label>
                        <input
                        type="text"
                        className="form-control"
                        id="lastName"
                        placeholder="Doe"
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="email" className="form-label">
                        Email Address
                        </label>
                        <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="example@email.com"
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="phone" className="form-label">
                        Phone Number
                        </label>
                        <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        placeholder="+65 9123 4567"
                        />
                    </div>
                </div>

                <div className="p-4">
                    {/* Manage Password Section */}
                    <h5 className="fw-semibold mb-3">Manage Password <span className="edit-text cursor-pointer ms-2">Edit</span></h5>
                    <div className="row g-3">
                      {/* Password */}
                    <div className="col-md-6 position-relative">
                        <label htmlFor="oldpassword" className="form-label input-label">Old Password:</label>
                        <input
                        type={showOldPassword ? 'text' : 'password'}
                        className="form-control pe-5"
                        id="oldpassword"
                        placeholder="********"
                        style={{
                            WebkitTextSecurity: showOldPassword ? 'none' : 'asterisk'
                        }}
                        />
                        <span
                        onClick={toggleOldPassword}
                        style={{
                            position: 'absolute',
                            right: '25px',
                            top: '70%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            color: '#6c757d'
                        }}
                        >
                        {showOldPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
                        </span>
                    </div>

                    {/* Confirm Password */}
                    <div className="col-md-6 position-relative">
                        <label htmlFor="newpassword" className="form-label input-label">New Password:</label>
                        <input
                        type={showNewPassword ? 'text' : 'password'}
                        className="form-control pe-5"
                        id="newpassword"
                        placeholder="********"
                        style={{
                            WebkitTextSecurity: showNewPassword ? 'none' : 'asterisk'
                        }}
                        />
                        <span
                        onClick={toggleNewPassword}
                        style={{
                            position: 'absolute',
                            right: '25px',
                            top: '70%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            color: '#6c757d'
                        }}
                        >
                        {showNewPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
                        </span>
                    </div>
                    </div>
                </div>

                {/* Update Button */}
                <div className="my-4 text-center">
                    <button className="primary-button px-5">Update</button>
                </div>
            </div>
        </div>
    </div>
  );
}
