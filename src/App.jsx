import React, { useEffect, useState } from "react";
import AcceptOffer from "./components/AcceptOffer";
import ShowOffer from "./components/ShowOffer";

const App = () => {
  const [isShow, setIsShow] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const handleClicked = () => {
    setIsShow(true);
  };
  const handleClose = () => {
    setIsShow(false);
    setIsAccepted(false);
  };
  const handleAccepted = () => {
    setIsAccepted(true);
    setIsShow(false);
  };

  const handleOutSideClicked = (e) => {
    console.log(e.target.className);
    if (
      e.target.className ===
      "flex flex-col justify-center items-center h-screen"
    ) {
      handleClose();
    }
  };

  return (
    <div
      onClick={handleOutSideClicked}
      className="flex flex-col justify-center items-center h-screen"
    >
      {!isShow && !isAccepted && <ShowOffer handleClicked={handleClicked} />}

      {isShow && !isAccepted && (
        <AcceptOffer
          handleClose={handleClose}
          handleAccepted={handleAccepted}
        />
      )}

      {isAccepted && (
        <div className="flex flex-col items-center justify-center">
          <div
            className="
            w-16 h-16 rounded-full bg-green-500 text-white
            flex items-center justify-center text-3xl
            animate-[blink_0.8s_ease-in-out_infinite]
    "
          >
            ✓
          </div>

          <p className="text-green-600 mt-2 font-bold text-2xl">
            Offer Accepted
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
