import React from "react";
import logo from '../assets/logo.png';

export default function SignupSidebar({ currentStep }) {
  const steps = [
    { id: 1, label: "Account Details", sub: "Basic Information" },
    { id: 2, label: "Singapore Authentication", sub: "Document Upload" },
    { id: 3, label: "Create Profile", sub: "Your Offering" },
  ];

  return (
    <div className="d-flex flex-column h-100 justify-content-start p-4 gap-4 vh-100 signup-sidebar" >
      {/* Logo */}
      <div className="text-center">
        <img src={logo} alt='login image'className="logo-login"/>
      </div>

      {/* Steps */}
      <ul className="list-unstyled mt-4">
        {steps.map((step) => (
          <li
            key={step.id}
            className={`mb-4 d-flex align-items-start ${
              currentStep >= step.id ? "fw-bold text-success" : "text-muted"
            }`}
          >
            <div
              className={`rounded-circle border d-flex justify-content-center align-items-center me-2`}
              style={{
                width: "35px",
                height: "35px",
                padding: "10px",
                backgroundColor: currentStep >= step.id ? "#557F74" : "transparent",
                color: currentStep >= step.id ? "white" : "inherit",
                borderColor: currentStep >= step.id ? "#198754" : "#ccc",
              }}
            >
              {step.id}
            </div>
            <div>
              <div 
              style={{color: currentStep >= step.id ? "#557F74" : "inherit",}}>{step.label}</div>
              <small className={currentStep >= step.id ? "text-step" : "text-muted"} 
              >
                {step.sub}
              </small>
            </div>
          </li>
        ))}
      </ul>

      <div></div>
    </div>
  );
}
