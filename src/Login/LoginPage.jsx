import React, { useState } from 'react';
import loginLleft from '../assets/login-left.png';
import { Eye, EyeClosed } from 'lucide-react'; 
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

export default function LoginPage() {

  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className="container-fluid vh-100 body-bg overflow-hidden">
      <div className="row h-100">
        {/* Left Side Image */}
        <div className="col-md-5 d-none d-md-block p-0 dark-bg">
          <div className='login-left'>
            <img src={loginLleft} alt='login image' />
          </div>
        </div>

        {/* Right Side Login Card */}
        <div className="col-12 col-md-7 d-flex align-items-center justify-content-center">
          <div className="login-card p-5 w-75">
            {/* Logo & Heading */}
            <div className="text-center mb-4">
              <img src={logo} alt="Logo" className=" logo-login" />
              <p className="my-3 login-title">Merchant Login</p>
              <h2 className="login-heading">Access Your Business Dashboard</h2>
            </div>

            {/* Form */}
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label input-label">Email Address:</label>
                <input type="email" className="form-control" id="email" placeholder="xyz@gmail.com" />
              </div>

              <div className="mb-3 position-relative pass-input">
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
                >
                  {showPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
                </span>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label " htmlFor="rememberMe">Remember Me</label>
                </div>
                <a href="#" className="text-decoration-none forgot-text">Forgot Password?</a>
              </div>

              <div className="text-center mb-3">
                <button type="submit" className="btn text-white py-2 px-5 btn-bg">Sign In</button>
              </div>

              <p className="text-center .noaccount-text">
                Don't Have An Account?{' '}
                <Link to={'/signup'} className="text-decoration-none signup-text">Sign Up Now</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

