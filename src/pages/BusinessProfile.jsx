import React from 'react';
import { Building, Camera } from 'lucide-react';
import BusinessImgOne from '../assets/businessImg1.png'
import BusinessImgTwo from '../assets/businessImg2.png'
import BusinessImgThree from '../assets/businessImg3.png'

const BusinessProfile = () => {

    const galleryImages = [
        BusinessImgOne,
        BusinessImgTwo,
        BusinessImgThree,
        BusinessImgOne
    ];

  return (
    <div className="container">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2>Business Profile</h2>
          <p>View and edit your business details and gallery.</p>
        </div>
        <button className="primary-button">Edit Profile</button>
      </div>

      {/* Basic Information Card */}
      <div className="custom-card bg-white mb-4">
        <div className="card-body">
          <h5 className="card-title mb-4"> <Building size={18} className='me-1'/> Basic Information</h5>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Business Name</label>
              <input type="text" className="form-control" placeholder="Enter business name" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Business Email</label>
              <input type="email" className="form-control" placeholder="Enter email" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Phone Number</label>
              <input type="text" className="form-control" placeholder="Enter phone number" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Website</label>
              <input type="url" className="form-control" placeholder="Enter website URL" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Address</label>
              <textarea className="form-control" rows="2" placeholder="Enter address"></textarea>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Business Description</label>
              <textarea className="form-control" rows="2" placeholder="Enter business description"></textarea>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Business Hours</label>
              <input type="text" className="form-control" placeholder="e.g. Mon-Fri, 9am - 6pm" />
            </div>
          </div>
        </div>
      </div>

      {/* Business Gallery Card */}
      <div className="custom-card bg-white mb-5">
        <div className="card-body">
          <h5 className="card-title"><Camera size={18} className='me-2'/>Business Gallery</h5>
          <p className="card-text">A collection of images representing your business.</p>
          <div className="row">
            {galleryImages.map((img, index) => (
                <div key={index} className="col-12 col-sm-6 col-md-3">
                    <img src={img} alt={`Gallery ${index + 1}`} className="img-fluid rounded shadow-sm w-100" />
                </div>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default BusinessProfile;