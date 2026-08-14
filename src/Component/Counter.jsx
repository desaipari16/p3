import React, { useState } from "react";

function Counter() {
  // State
  const [count, setCount] = useState(0);

  // Increase counter
  const increase = () => {
    setCount(count + 1);
  };

  // Decrease counter
  const decrease = () => {
    setCount(count - 1);
  };

  // Reset counter
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8">

      {/* Card Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
          <span className="text-3xl">🔢</span>
        </div>

        <h2 className="text-2xl font-bold text-slate-800">
          Simple Counter
        </h2>

        <p className="text-slate-500 text-sm mt-1">
          Click the buttons to change the value
        </p>
      </div>

      {/* Counter Display */}
      <div className="mt-8 bg-slate-100 rounded-2xl py-8 text-center">

        <p className="text-sm uppercase tracking-widest text-slate-500 font-semibold">
          Current Value
        </p>

        <h3 className="text-6xl font-extrabold text-blue-700 mt-3">
          {count}
        </h3>

      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-4 mt-6">

        {/* Decrease */}
        <button
          onClick={decrease}
          className="bg-red-500 hover:bg-red-600 active:scale-95 text-white font-bold py-3 rounded-xl transition duration-200 shadow-md"
        >
          − Decrease
        </button>

        {/* Increase */}
        <button
          onClick={increase}
          className="bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold py-3 rounded-xl transition duration-200 shadow-md"
        >
          + Increase
        </button>

      </div>

      {/* Reset */}
      <button
        onClick={reset}
        className="w-full mt-4 bg-slate-800 hover:bg-slate-900 active:scale-95 text-white font-semibold py-3 rounded-xl transition duration-200"
      >
        ↻ Reset Counter
      </button>

      {/* Status */}
      <div className="mt-6 text-center">

        {count > 0 && (
          <p className="text-green-600 font-medium">
            Counter is positive
          </p>
        )}

        {count < 0 && (
          <p className="text-red-600 font-medium">
            Counter is negative
          </p>
        )}

        {count === 0 && (
          <p className="text-slate-500 font-medium">
            Counter is at zero
          </p>
        )}

      </div>

    </div>
  );
}

export default Counter;