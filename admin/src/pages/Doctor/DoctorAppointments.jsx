import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { useEffect } from "react";
import { div } from "framer-motion/client";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  return (
    <div className="w-full max-w-6xl m-5">
      <p className="mb-4 text-xl font-semibold text-gray-800">
        All Appointments
      </p>

      <div className="bg-white border rounded-2xl shadow-sm text-sm max-h-[80vh] min-h-[50vh] overflow-y-auto">
        {/* Header Row */}
        <div className="hidden sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_2fr_1fr_1fr] gap-3 py-3 px-6 border-b bg-gray-50 text-gray-700 font-medium">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {/* Appointment Rows */}
        {appointments.reverse().map((item, index) => (
          <div
            key={index}
            className="grid sm:grid-cols-[0.5fr_2fr_1fr_1fr_2fr_1fr_1fr] gap-3 py-3 px-6 border-b items-center hover:bg-gray-50 transition-colors"
          >
            {/* Index */}
            <p className="text-gray-600">{index + 1}</p>

            {/* Patient Info */}
            <div className="flex items-center gap-3">
              <img
                src={item.userData.image}
                alt={item.userData.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <p className="font-medium text-gray-800">{item.userData.name}</p>
            </div>

            {/* Payment */}
            <p
              className={`px-2 py-1 rounded text-center font-semibold ${
                item.payment
                  ? "bg-green-100 text-green-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {item.payment ? "Online" : "Cash"}
            </p>

            {/* Age */}
            <p className="text-gray-600">{calculateAge(item.userData.dob)}</p>

            {/* Date & Time */}
            <p className="text-gray-600">
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>

            {/* Fees */}
            <p className="text-gray-800 font-medium">
              {currency}
              {item.amount}
            </p>
            {item.cancelled ? (
              <p className="text-red-500 font-medium"> Cancelled </p>
            ) : item.isCompleted ? (
              <p className="text-green-500 font-medium"> Completed </p>
            ) : (
              <div className="flex items-center gap-3">
                <img
                  onClick={() => cancelAppointment(item._id)}
                  src={assets.cancel_icon}
                  alt="Cancel"
                  className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform"
                />
                <img
                  onClick={() => completeAppointment(item._id)}
                  src={assets.tick_icon}
                  alt="Approve"
                  className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform"
                />
              </div>
            )}
            {/* Actions */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorAppointments;
