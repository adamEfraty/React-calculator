import { useState } from "react";
import { buttons } from "./data/app";
import { hMap } from "./data/app";
import "./App.css";

function App() {
  const [isBtnPressed, setIsBtnPressed] = useState<boolean>(false);
  const [currInt, setCurrInt] = useState<string>("");
  const [prevInt, setPrevInt] = useState<string>("");
  const [operation, setOperation] = useState<string>("");

  function calculate() {
    if (operation && prevInt !== "" && currInt !== "") {
      const fn = hMap[operation];
      return String(fn(Number(prevInt), Number(currInt)));
    }
    return false;
  }

  function handleClick(type: string) {
    setIsBtnPressed(true);
    if (type === "C") {
      setCurrInt("");
      setPrevInt("");
      setOperation("");
    } else if (type === "DEL") {
      setCurrInt((p) => p.slice(0, -1));
    } else if (hMap[type]) {
      const result = calculate();
      result ? setPrevInt(result) : currInt ? setPrevInt(currInt) : null;
      result || currInt ? setCurrInt("") : null;
      setOperation(type);
      // setOperation(type);
    } else if (type === "=") {
      const result = calculate();
      if (result) {
        setCurrInt(result);
        setPrevInt("");
      }
      setOperation("");
    } else {
      setCurrInt((p) => p + type);
    }
    setIsBtnPressed(false);
  }

  return (
    <div className="App">
      <div className="calc">
        <div className="solution prevInt">{prevInt}</div>
        <div className="solution currInt">{currInt}</div>
        <div className="buttons">
          {buttons.map((row, i) => (
            <div key={i} className="button-row">
              {row.map((buttonType) => (
                <button
                  disabled={isBtnPressed}
                  key={buttonType}
                  onClick={() => handleClick(buttonType)}
                >
                  {buttonType}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
