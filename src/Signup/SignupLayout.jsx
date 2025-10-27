import React, { useState } from "react";
import Sidebar from "./SignupSidebar";
import StepperForm from "./StepperForm";

export default function SignupLayout() {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="d-flex">
      {/* Left Sidebar */}
      <div className="bg-white" >
        <Sidebar currentStep={step} />
      </div>

      {/* Right Content */}
      <div className="flex-grow-1 p-4 px-5 body-bg">
        <StepperForm step={step} nextStep={nextStep} prevStep={prevStep} setStep={setStep} />
      </div>
    </div>
  );
}
