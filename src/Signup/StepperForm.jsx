import React from "react";
import StepOne from "./forms/StepOne";
import StepTwo from "./forms/StepTwo";
import StepThree from "./forms/StepThree";
import StepFour from "./forms/StepFour";

export default function StepperForm({ step, nextStep, prevStep, setStep  }) {
  const getProgressWidth = () => {
    if (step === 1) return "26%";
    if (step === 2) return "52.5%";
    if (step === 3) return "80%";
  };

  return (
    <div className="h-100 d-flex flex-column justify-content-start m-4">
      {/* Top Green Progress Line */}
      {step <= 3 && (
        <div className="position-relative mb-4" >
        <div className="" style={{ height: "4px", backgroundColor: "#e0e0e0", width: "80%" }} >
            <div
                className="position-absolute top-0 start-0 h-100 bg-success transition" 
                style={{ width: getProgressWidth(), transition: "width 0.3s ease" }}
            ></div>
            <div className="position-absolute top-0 end-0 text-muted" style={{ marginTop: "-20px" }}>
            Step {step} of 3
            </div>
        </div>
      </div>
      )}

      {/* Form content */}
      <div className="flex-grow-1">
        {step === 1 && <StepOne nextStep={nextStep} />}
        {step === 2 && <StepTwo nextStep={nextStep} prevStep={prevStep} />}
        {step === 3 && <StepThree prevStep={prevStep} setStep={setStep} />}
        {step === 4 && <StepFour />}
      </div>
    </div>
  );
}
