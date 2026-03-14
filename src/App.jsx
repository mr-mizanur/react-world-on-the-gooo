import { useState } from "react";
import Countrse from "./assets/compnent/countres/countrse";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>React World on the go...</h1>

      <Countrse />
    </>
  );
}

export default App;