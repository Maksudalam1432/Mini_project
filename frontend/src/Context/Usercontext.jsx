import React, { createContext } from "react";

export const datacontext = createContext();

function Usercontext({ children }) {
  const serverlUrl = "http://localhost:3000"; // your backend base URL
  return (
    
    <datacontext.Provider value={serverlUrl}>
      {children}
    </datacontext.Provider>
  );
}

export default Usercontext;
