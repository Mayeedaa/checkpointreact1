import React from "react";

function App() {
  return (
    <>
      <div className="App min-h-screen bg-gray-100">

        
        <nav className="bg-pink-600 text-white px-6 py-4 shadow-md">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">My App</h1>
            <ul className="flex gap-6">
              <li className="hover:text-pink-200 cursor-pointer">Home</li>
              <li className="hover:text-pink-200 cursor-pointer">About</li>
              <li className="hover:text-pink-200 cursor-pointer">Contact</li>
            </ul>
          </div>
        </nav>

        {/* HEADING */}
        <div className="text-center mt-12">
          <h2 className="text-4xl font-bold text-pink-800">Welcome to My App</h2>
          <p className="text-pink-600 mt-2">
            my project 
          </p>
        </div>

        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 px-6">

         
          <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Card One</h3>
            <p className="text-pink-600">
              first card
            </p>
          </div>

        
          <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Card Two</h3>
            <p className="text-pink-600">
              second card
            </p>
          </div>

          
          <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Card Three</h3>
            <p className="text-pink-600">
             third card
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default App;
