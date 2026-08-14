import React from "react";
import Counter from "./Component/Counter";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white">
            Counter App
            
          </h1>

          <p className="text-blue-200 mt-2">
            React useState & Event Handling
          </p>
        </div>

        {/* Counter Component */}
        <Counter />

        {/* Footer */}
        <p className="text-center text-slate-400 text-sm mt-8">
          Built with React + Tailwind CSS
        </p>

      </div>

    </div>
  );
}

export default App;