import React from "react";

function MobileExperiences() {
  return (
    <>
      <div className="row mt-5">
        <div className="col-md-1"></div>
        <div className="col-md-2 text-center">
          <img src="/images/firstimg.webp" alt="Healthcare" className="w-100" />
          <h4 className="my-4">Healthcare</h4>
        </div>
        <div className="col-md-2 text-center">
          <img src="/images/imageTwo.webp" alt="Ecommerce" className="w-100" />
          <h4 className="my-4">Ecommerce</h4>
        </div>
        <div className="col-md-2 text-center">
          <img src="/images/Logistics.webp" alt="Logistics" className="w-100" />
          <h4 className="my-4">Logistics</h4>
        </div>
        <div className="col-md-2 text-center">
          <img src="/images/imageThree.webp" alt="Food" className="w-100" />
          <h4 className="my-4">Food</h4>
        </div>
        <div className="col-md-2 text-center">
          <img
            src="/images/imageFour.webp"
            alt="Agriculture"
            className="w-100"
          />
          <h4 className="my-4">Agriculture</h4>
        </div>
        <div className="col-md-1"></div>
      </div>
    </>
  );
}

export default MobileExperiences;
