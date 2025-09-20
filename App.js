import React, { useState } from "react";

export default function App() {
  const [screen, setScreen] = useState("home");

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
      <div className="w-full max-w-md md:max-w-4xl bg-white shadow-xl rounded-2xl overflow-hidden">
        {screen === "home" && <Home onNext={() => setScreen("doctors")} />}
        {screen === "doctors" && <Doctors onNext={() => setScreen("appointment")} />}
        {screen === "appointment" && <Appointment />}
      </div>
    </div>
  );
}

function Home({ onNext }) {
  return (
    <div>
      {/* Header */}
      <div className="bg-teal-600 text-white p-6">
        <h2 className="text-lg">Hello,</h2>
        <h1 className="text-2xl font-bold">George Floyd</h1>
        <input
          type="text"
          placeholder="Search"
          className="w-full mt-4 p-2 rounded-full text-black"
        />
      </div>

      {/* Services */}
      <div className="p-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Services</h3>
          <span className="text-sm text-blue-500 cursor-pointer">See all</span>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
          {["Covid-19", "Doctors", "Hospitals", "Medicines"].map((s) => (
            <div
              key={s}
              className="flex flex-col items-center text-sm bg-gray-100 p-3 rounded-xl cursor-pointer hover:bg-gray-200"
              onClick={onNext}
            >
              <div className="w-12 h-12 bg-teal-500 rounded-full"></div>
              <span className="mt-2">{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Update */}
      <div className="p-4">
        <h3 className="font-semibold">Daily Update</h3>
        <div className="bg-gray-100 p-3 rounded-xl mt-2 hover:bg-gray-200">
          <p className="font-medium">Symptoms of Covid to watch out for</p>
          <p className="text-xs text-gray-500">August 09 • 08:23 AM</p>
        </div>
      </div>
    </div>
  );
}

function Doctors({ onNext }) {
  return (
    <div>
      <div className="bg-teal-600 text-white p-6">
        <h1 className="text-2xl font-bold">Doctors</h1>
        <input
          type="text"
          placeholder="Search"
          className="w-full mt-4 p-2 rounded-full text-black"
        />
      </div>

      {/* Responsive grid */}
      <div className="p-4 grid gap-4 md:grid-cols-2">
        <DoctorCard
          name="Darrell Steward"
          exp="3 years"
          rating="92%"
          onNext={onNext}
        />
        <DoctorCard
          name="Wade Warren"
          exp="3 years"
          rating="92%"
          onNext={onNext}
        />
        <DoctorCard
          name="Jenny Wilson"
          exp="5 years"
          rating="95%"
          onNext={onNext}
        />
      </div>
    </div>
  );
}

function DoctorCard({ name, exp, rating, onNext }) {
  return (
    <div className="bg-gray-100 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:bg-gray-200">
      <div>
        <h3 className="font-bold">{name}</h3>
        <p className="text-sm text-gray-500">
          {exp} • {rating}
        </p>
        <p className="font-semibold mt-1">$80</p>
      </div>
      <button
        onClick={onNext}
        className="bg-orange-500 text-white px-4 py-2 rounded-xl w-full sm:w-auto"
      >
        Make an appointment
      </button>
    </div>
  );
}

function Appointment() {
  return (
    <div>
      <div className="bg-teal-600 text-white p-6">
        <h1 className="text-xl font-bold">Appointment</h1>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-gray-100 p-4 rounded-xl">
          <h3 className="font-bold">Wade Warren</h3>
          <p className="text-sm text-gray-500">General Practitioner</p>
          <p className="text-sm mt-2">3 years • 92%</p>
        </div>

        <div className="bg-gray-100 p-4 rounded-xl">
          <div className="flex justify-between">
            <span>Total cost</span>
            <span className="font-semibold">$80</span>
          </div>
          <div className="flex justify-between">
            <span>To pay</span>
            <span className="font-semibold">$80</span>
          </div>
        </div>

        <button className="w-full bg-gray-200 p-2 rounded-lg text-left hover:bg-gray-300">
          Use promo code
        </button>

        <div>
          <h3 className="font-semibold mb-2">Payment Options</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input type="radio" name="pay" defaultChecked /> PayPal
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="pay" /> Credit Card
            </label>
          </div>
        </div>

        <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600">
          Pay & Confirm
        </button>
      </div>
    </div>
  );
}