import React from "react";

const ShowOffer = ({ handleClicked }) => {
  return (
    <button
      onClick={handleClicked}
      className="
          w-[15%] mt-2 p-4 rounded-xl font-medium text-white bg-indigo-600
          cursor-pointer
          transition-all duration-200
          hover:-translate-y-1 hover:shadow-lg hover:bg-indigo-700
          active:scale-95 active:shadow-md
        "
    >
      Show offer
    </button>
  );
};

export default ShowOffer;
