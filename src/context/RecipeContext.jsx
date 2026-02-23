import React, { createContext, useState } from "react";

export const recipeContext = createContext();
const RecipeContext = ({ children }) => {
  const [data, setdata] = useState([]);
  console.log(data);
  return (
    <recipeContext.Provider value={{ data, setdata }}>
      {children}
    </recipeContext.Provider>
  );
};

export default RecipeContext;
