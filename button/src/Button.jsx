import { useState, useEffect } from "react";
import React from "react";

function CalorieButton() {
  let [calories, setCalories] = useState(0);
  const data = localStorage.getItem("calories");

  useEffect(() => {
    if (data) {
      setCalories(JSON.parse(data));
    }
  }, []);
  return (
    <>
      <button
        onClick={() => {
          const value = calories + 1;
          setCalories(value);
          localStorage.setItem("calories", value);
        }}
      >
        Fat?
      </button>
      <p className="d">You have Ate {calories} Poison</p>
      <button
        onClick={() => {
          setCalories(0);
          localStorage.removeItem("calories");
        }}
      >
        Reset?
      </button>
    </>
  );
}
export default CalorieButton;
