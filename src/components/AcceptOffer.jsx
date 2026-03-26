import React from "react";

const AcceptOffer = ({ handleAccepted, handleClose }) => {
  return (
    <div className="w-[350px] bg-white rounded-2xl shadow-xl p-6 relative">
      <button
        onClick={handleClose}
        className="absolute top-4 right-5 text-zinc-700 
        cursor-pointer hover:text-zinc-500 text-2xl"
      >
        ✕
      </button>

      {/* 📝 Content */}
      <div className="flex flex-col items-center text-center gap-4 mt-4">
        <h2 className="text-xl font-semibold text-gray-800 ">
          Special Offer 🎉
        </h2>

        <p className="text-gray-600 text-sm">
          Click the button below to accept our amazing offer
        </p>

        {/* ✅ Button */}
        <button
          onClick={handleAccepted}
          className="
          w-full mt-2 p-4 rounded-xl font-medium text-white bg-indigo-600
          cursor-pointer
          transition-all duration-200
          hover:-translate-y-1 hover:shadow-lg hover:bg-indigo-700
          active:scale-95 active:shadow-md
        "
        >
          Accept Offer
        </button>
      </div>
    </div>
  );
};

export default AcceptOffer;
