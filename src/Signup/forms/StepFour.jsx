import React from "react";
import UnderReview from '../../assets/under-review.png'
import { Link } from "react-router-dom";

export default function StepFour() {
  return (
    <div className="container">
      <div className="d-flex justify-content-center align-items-center h-100">
      <div className="custom-card p-5 text-center stepfour-card w-100" >
        <div className="d-flex flex-column align-items-center" >
            <div>
            <img src={UnderReview} alt="Thank You" className="mb-4 " />
            </div>
            
            <div className="under-review">
                <h4 className="text-success mb-3">Your Account is Under Review</h4>

                <p className="stepform-desc my-4">
                We’ve received your registration details and documents.Our team is currently verifying your business information to ensure everything meets the requirements.
                </p>
                
                <div className="mt-4">
                <Link to={"/dashboard"}> <button className="btn text-white button-primary">Go To Dashboard</button></Link>
                </div>
            </div>
        </div>
        

      </div>
    </div>
    </div>
  );
}
