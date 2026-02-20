import { useState, useRef } from "react";
import Add from "./componets/Add";
import Subtract from "./componets/Subtract";
import Multiply from "./componets/Multiply";
import Divide from "./componets/Divide";
import calc from "./logo/calc.png";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const [result, setResult] = useState(0);

  function clearOnFocus() {
    inputRef.current.value = "";
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = "0";
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div className="App">
      <img
        className="Logo"
        height={100}
        src={calc}
        alt="Calc Logo"
      />

      <h1>My first React App</h1>
      <h3>Calculator</h3>

      <form>
        <p>{result}</p>

        <input
          ref={inputRef}
          type="number"
          placeholder="Type a number"
          onFocus={clearOnFocus}
        />

        <div className="operations">
          <Add inputRef={inputRef} setResult={setResult} />
          <Subtract inputRef={inputRef} setResult={setResult} />
          <Multiply inputRef={inputRef} setResult={setResult} />
          <Divide inputRef={inputRef} setResult={setResult} />
        </div>

        <div className="bottom-buttons">
          <button onClick={resetInput}>reset input</button>
          <button onClick={resetResult}>reset result</button>
        </div>
      </form>
    </div>
  );
}

export default App;