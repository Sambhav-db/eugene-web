import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import settingsImg from '../assets/settings.png'; // Use your own image path

const Setting = () => {
  const settingOptions = [
    { label: 'Personal Information', path: '/settings/personal-details' },
    { label: 'Business Details', path: '/settings/business-details' },
    { label: 'Notifications', path: '/settings/notifications' },
    { label: 'Privacy Policy', path: '/settings/privacy-policy' },
  ];

  return (
    <div className="container settings-page">
      {/* Page Title */}
      <div className='settings-card rounded-3 bg-white p-4'>
        <h2 className="mb-4">Settings</h2>

        {/* Grid Layout: 2 Columns */}
        <div className="row settings-row">
            {/* Left Column: Buttons */}
            <div className="col-md-6 individual-page d-flex flex-column gap-3">
            {settingOptions.map((item, index) => (
                <Link to={item.path} key={index} className="setting-item d-flex justify-content-between align-items-center">
                {item.label}
                <ChevronRight size={18} />
                </Link>
            ))}
            </div>

            {/* Right Column: Image */}
            <div className="col-md-6 text-center mt-4 mt-md-0">
            <img
                src={settingsImg}
                alt="Settings Illustration"
                className="img-fluid"
                style={{ maxHeight: '300px' }}
            />
            </div>
        </div>
      </div>
    </div>
  );
};

export default Setting;
