import { Eye, EyeClosed } from "lucide-react";
import React, { useState } from "react";

export default function StepOne({ nextStep }) {

      const [showPassword, setShowPassword] = useState(false);
      const [showCPassword, setShowCPassword] = useState(false);
    
      const togglePassword = () => {
        setShowPassword(prev => !prev);
      };
      const toggleCPassword = () => setShowCPassword(prev => !prev);

  return (

    <div lassName="container">
        <h4 className="mb-2 stepform-title">Create Your Account</h4>
        <p className="text-muted stepform-desc">Begin your journey with us by setting up your account credentials</p>
        
        <div className="custom-card">
            <div className="p-3">
                <p className="form-title-basic">Basic Information</p>
                <div className="row g-4 ">
                    <div className="col-md-6">
                        <label className="form-label input-label">Name</label>
                        <input type="text" className="form-control" placeholder="John Doe" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label input-label">Email Address</label>
                        <input type="email" className="form-control" placeholder="john@gmail.com" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label input-label">Date of Birth</label>
                        <input type="text" className="form-control" placeholder="DD/MM/YYYY" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label input-label">Contact Number</label>
                        <input type="text" className="form-control" placeholder="+91 9876543210" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label input-label">Address</label>
                        <textarea type="textarea" className="form-control" placeholder="123 Street, City" rows="2"></textarea>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label input-label">Sex</label>
                        <input type="text" className="form-control" placeholder="123 Street, City" />
                    </div>
                     {/* Password */}
                    <div className="col-md-6 position-relative">
                        <label htmlFor="password" className="form-label input-label">Password:</label>
                        <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-control pe-5"
                        id="password"
                        placeholder="********"
                        style={{
                            WebkitTextSecurity: showPassword ? 'none' : 'asterisk'
                        }}
                        />
                        <span
                        onClick={togglePassword}
                        style={{
                            position: 'absolute',
                            right: '25px',
                            top: '70%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            color: '#6c757d'
                        }}
                        >
                        {showPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
                        </span>
                    </div>

                    {/* Confirm Password */}
                    <div className="col-md-6 position-relative">
                        <label htmlFor="Cpassword" className="form-label input-label">Confirm Password:</label>
                        <input
                        type={showCPassword ? 'text' : 'password'}
                        className="form-control pe-5"
                        id="Cpassword"
                        placeholder="********"
                        style={{
                            WebkitTextSecurity: showCPassword ? 'none' : 'asterisk'
                        }}
                        />
                        <span
                        onClick={toggleCPassword}
                        style={{
                            position: 'absolute',
                            right: '25px',
                            top: '70%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            color: '#6c757d'
                        }}
                        >
                        {showCPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
                        </span>
                    </div>
                </div>

                <div className="mt-4 text-end">
                    <button className="button-primary" onClick={nextStep}>
                        Next
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
}
