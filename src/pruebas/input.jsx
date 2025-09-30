import { useEffect } from "react";

// import './App.css';
function Input() {
  useEffect(() => {
      console.log("me estoy montando");

    return () => {
      console.log("El componente se ha desmontado");
    };
  }, []);
  return (
    <div>
      <h1>Input</h1>
      <input type="text" placeholder="aroa" />
    </div>
  );
}

export default Input;
