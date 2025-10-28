import React from "react";

export default function StepThree({ setStep, prevStep }) {
  return (
    <div>
      <h4 className="mb-2 stepform-title">Get Start Your Business</h4>
      <p className="stepform-desc">Start your Business</p>

      <div className="custom-card p-4">
        <p className="stepform-desc mb-1">Welcome ,</p>
        <h4 className="mb-3 stepform-title">Beauty House</h4>

        <div className="d-flex flex-column gap-4 my-4">
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="t&c" />
            <label className="form-check-label step-checkbox" htmlFor="t&c">By signing up, you're agreeing to our <span>Terms & Conditions</span> and <span>rivacy Policy.</span></label>
          </div>

          <div className="form-check">
              <input className="form-check-input" type="checkbox" id="license" />
              <label className="form-check-label step-checkbox" htmlFor="license">I agree to these terms, License Agreement, Return Policy, Acceptable Use Policy, Consent cookie banner, Disclaimer.</label>
          </div>
        </div>


         <div className="d-flex justify-content-start mt-4 gap-2">
          <button className="btn text-white button-primary" onClick={prevStep}>Back</button>
          <button className="btn text-white button-primary" onClick={() => setStep(4)}>Go To Dashboard</button>
        </div>
      </div>
    </div>
  );
}
