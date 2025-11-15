import React, { useState } from "react";
import { motion } from "framer-motion";

const DoctorSuggestion = () => {
  const [symptoms, setSymptoms] = useState("");
  const [suggestion, setSuggestion] = useState("");

  // Mapping of symptoms to doctor specialties
  const doctorMap = {
    fever: "General Physician",
    cough: "Pulmonologist",
    cold: "General Physician",
    headache: "Neurologist",
    stomach: "Gastroenterologist",
    heart: "Cardiologist",
    skin: "Dermatologist",
    rash: "Dermatologist",
    allergy: "Allergist",
    pain: "Orthopedic",
    diabetes: "Endocrinologist",
    eye: "Ophthalmologist",
    ear: "ENT Specialist",
    depression: "Psychiatrist",
    anxiety: "Psychiatrist",
    fatigue: "General Physician",
    infection: "General Physician",
    dizziness: "Neurologist",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = Object.keys(doctorMap).find((key) =>
      symptoms.toLowerCase().includes(key)
    );

    if (found) {
      setSuggestion(`You should consult a ${doctorMap[found]}.`);
    } else {
      setSuggestion(
        "We couldn't determine the exact specialty. Please consult a General Physician for an initial diagnosis."
      );
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-12 p-6 bg-white shadow-2xl rounded-2xl border border-gray-100">
      <h2 className="text-3xl font-bold mb-4 text-center text-blue-700">
        🩺 Smart Doctor Specialty Suggestion
      </h2>
      <p className="text-gray-600 text-center mb-6">
        Describe your symptoms, and we’ll recommend the right specialist for
        you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          rows="4"
          placeholder="Example: I have fever and cough for the past few days..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Suggest Doctor
        </button>
      </form>

      {suggestion && (
        <motion.div
          className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl text-blue-800"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-medium text-center">{suggestion}</p>
        </motion.div>
      )}
    </div>
  );
};

export default DoctorSuggestion;
