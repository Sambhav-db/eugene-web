import { ChevronRight } from "lucide-react";
import React from "react";

export default function PersonalDetailsSettings() {
  return (
    <div className="container">
       {/* Breadcrumb */}
      <div className="d-flex align-items-center mb-3 text-muted">
        <p className="mb-0">Settings</p>
        <ChevronRight size={16} className="mx-1" />
        <p className="mb-0 fw-semibold text-dark">Personal Details</p>
      </div>
        <div className="card shadow-sm border-0">
            <div className="card-body p-4">
                <h5 className="card-title mb-4 fw-bold">Personal Details  <span className="edit-text cursor-pointer">Edit</span></h5>

                {/* Personal Information */}
                <div className="row g-3 mb-4">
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

                {/* Manage Password Section */}
                <h6 className="fw-bold mb-3 mt-4">Manage Password <span className="edit-text cursor-pointer">Edit</span></h6>
                <div className="row g-3">
                <div className="col-md-6">
                    <label htmlFor="oldPassword" className="form-label">
                    Old Password
                    </label>
                    <input
                    type="password"
                    className="form-control"
                    id="oldPassword"
                    placeholder="Enter old password"
                    />
                </div>

                <div className="col-md-6">
                    <label htmlFor="newPassword" className="form-label">
                    New Password
                    </label>
                    <input
                    type="password"
                    className="form-control"
                    id="newPassword"
                    placeholder="Enter new password"
                    />
                </div>
                </div>

                {/* Save Button */}
                <div className="mt-4 text-end">
                <button className="btn btn-success px-4 py-2">Save Changes</button>
                </div>
            </div>
        </div>
    </div>
  );
}
