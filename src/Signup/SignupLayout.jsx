import React, { useState } from "react";
import Sidebar from "./SignupSidebar";
import StepperForm from "./StepperForm";

export default function SignupLayout() {
  const [step, setStep] = useState(1);

    //   () => {
  //   const savedStep = localStorage.getItem("signupStep");
  //   return savedStep ? Number(savedStep) : 1;
  // });

  // Persist step in localStorage whenever it changes
  // useEffect(() => {
  //   localStorage.setItem("signupStep", step);
  // }, [step]);

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="signup-layout d-flex flex-column flex-sm-row vh-100">
      {/* Left Sidebar */}
      <div className="sidebar bg-white flex-shrink-0 " >
        <Sidebar currentStep={step} />
      </div>

      {/* Right Content */}
      <div className="flex-grow-1 p-3 px-3 body-bg">
        <StepperForm step={step} nextStep={nextStep} prevStep={prevStep} setStep={setStep} />
      </div>
    </div>
  );
}
