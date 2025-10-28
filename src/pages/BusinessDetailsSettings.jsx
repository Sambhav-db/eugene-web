import React, { useState } from "react";
import { ChevronRight, CloudUpload, File, Info } from "lucide-react";

export default function BusinessDetailsSettings() {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (

   <div className="container" >
      {/* Breadcrumb */}
      <div className="d-flex align-items-center mb-3 text-muted">
        <p className="mb-0">Settings</p>
        <ChevronRight size={16} className="mx-1" />
        <p className="mb-0 fw-medium text-dark">Business Details</p>
      </div>

      <div className="custom-card shadow-sm border-0">
            <div className="card-body">
                <h2 className="card-title mb-4">Business Detail  <span className="edit-text cursor-pointer ms-2">Edit</span></h2>

                {/* Business Information */}
                <div className="row g-3 mb-4 p-4">
                    {/* Left Column - Text Inputs */}
                    <div className="col-md-6">
                      <p className="form-title">1. Business Registration Information</p>
                      <div className="mb-3">
                        <label className="form-label input-label">Business Name :</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="My Beauty House"
                        />
                      </div>
            
                      <div className="mb-3">
                        <label className="form-label input-label">Upload Business Registration Certificate</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="123MMA-123"
                        />
                        <p className="after-input mt-2">This is the Unique Entity Number (UEN) or ACRA Registration Number issued by Singapore’s government</p>
                      </div>
            
                      <div className="mb-3">
                      <label className="form-label input-label">Upload NRIC or Passport</label>
                      <div className="upload-box text-center p-4  rounded-3 position-relative">
                        <input
                          type="file"
                          id="fileUpload1"
                          className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                          <CloudUpload size={40} className="text-success mb-3" />
                          <p className="mb-2 after-input">
                            Drag and drop your Logo or Profile
                          </p>
                          <span className="text-muted mb-2">or</span>
                          <button
                            type="button"
                            className="btn text-white py-2 px-5 btn-bg"
                            onClick={() => document.getElementById("fileUpload").click()}
                          >
                            Choose File
                          </button>
                          {fileName && (
                            <p className="mt-2 small text-success">
                              <strong>{fileName}</strong>
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="d-flex gap-5" >
                          <p className="after-input mt-2"> <Info size={18}/>Accepted format: PNG,JPG,SVG </p>
                          <p className="after-input mt-2"> <File size={18}/> Max Size: 10MB</p>
                      </div>
                    </div> 
            
                    </div>
            
                    {/* Right Column - File Upload */}
                    <div className="col-md-6">
                      <div>
                        <p className="form-title">2. Business Registration Information</p>
                        <label className="form-label input-label">Upload NRIC or Passport</label>
                        <div className="upload-box text-center p-4  rounded-3 position-relative">
                          <input
                            type="file"
                            id="fileUpload2"
                            className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                            onChange={handleFileChange}
                          />
                          <div className="d-flex flex-column align-items-center justify-content-center h-100">
                            <CloudUpload size={40} className="text-success mb-3" />
                            <p className="mb-2 after-input">
                              Drag and drop your Logo or Profile
                            </p>
                            <span className="text-muted mb-2">or</span>
                            <button
                              type="button"
                              className="btn text-white py-2 px-5 btn-bg"
                              onClick={() => document.getElementById("fileUpload").click()}
                            >
                              Choose File
                            </button>
                            {fileName && (
                              <p className="mt-2 after-input">
                                <strong>{fileName}</strong>
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="d-flex gap-5" >
                            <p className="mt-2 after-input"> <Info size={18}/>Accepted format: PNG,JPG,SVG </p>
                            <p className="mt-2 after-input"> <File size={18}/> Max Size: 10MB</p>
                        </div>
                        <p className="mt-0 after-input">Collect NRIC (for Singapore residents) or Passport (for non-residents) to verify the merchant’s identity.</p>
                      </div>
            
                    </div>
                </div>

                <div className="row g-3 mb-4 p-4">
                  {/* Left Column - Text Inputs */}
                  <div className="col-md-6">
                      <div className="mb-3">
                      <p className="form-title">3. Bank Verification</p>
                      <label className="form-label input-label">Upload Bank Verification Letter</label>
                      <div className="upload-box text-center p-4 rounded-3 position-relative">
                        <input
                          type="file"
                          id="fileUpload3"
                          className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                          <CloudUpload size={40} className="text-success mb-3" />
                          <p className="mb-2 after-input">
                            Drag and drop your Logo or Profile
                          </p>
                          <span className="text-muted mb-2">or</span>
                          <button
                            type="button"
                            className="btn text-white py-2 px-5 btn-bg"
                            onClick={() => document.getElementById("fileUpload").click()}
                          >
                            Choose File
                          </button>
                          {fileName && (
                            <p className="mt-2 after-input">
                              <strong>{fileName}</strong>
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="d-flex gap-5" >
                          <p className="mt-2 after-input"> <Info size={18}/>Accepted format: PNG,JPG,SVG </p>
                          <p className="mt-2 after-input"> <File size={18}/> Max Size: 10MB</p>
                      </div>
                      <p className="mt-2 after-input">Request for a Bank Verification Letter. This document verifies that the merchant has a valid business bank account for receiving payments.</p>
                    </div>
                  </div>

                  <div className="col-md-6">
                      <div className="mb-3">
                      <p className="form-title">4. Bank Statement</p>
                      <label className="form-label input-label">Upload Bank Statement</label>
                      <div className="upload-box text-center p-4  rounded-3 position-relative">
                        <input
                          type="file"
                          id="fileUpload4"
                          className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                          <CloudUpload size={40} className="text-success mb-3" />
                          <p className="mb-2 after-input">
                            Drag and drop your Logo or Profile
                          </p>
                          <span className="text-muted mb-2">or</span>
                          <button
                            type="button"
                            className="btn text-white py-2 px-5 btn-bg"
                            onClick={() => document.getElementById("fileUpload").click()}
                          >
                            Choose File
                          </button>
                          {fileName && (
                            <p className="mt-2 after-input">
                              <strong>{fileName}</strong>
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="d-flex gap-5" >
                          <p className="mt-2 after-input"> <Info size={18}/>Accepted format: PNG,JPG,SVG </p>
                          <p className="mt-2 after-input"> <File size={18}/> Max Size: 10MB</p>
                      </div>
                      <p className="mt-2 after-input"> Request for a Bank Verification Letter. This document verifies that the merchant has a valid business bank account for receiving payments.</p>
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
