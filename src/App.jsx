import React, { useState, useEffect } from "react";
import "./index.css";

const API_URL = "https://api.frankfurter.dev/v1/latest";

function App() {
  const [input, setInput] = useState("");
  const [firstValue, setFirstValue] = useState("EUR");
  const [secondValue, setSecondValue] = useState("USD");
  const [converting, setConverting] = useState(false);
  const [currencies, setCurrencies] = useState(null);
  const [output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      async function getCurrencyInfo() {
        const getInfo = await fetch(`${API_URL}`);
        const data = await getInfo.json();
        const { rates } = await data;
        const keys = Object.keys(rates);
        setCurrencies(keys);
      }
      getCurrencyInfo();
    } catch (err) {
      console.log(err);
    } finally {
      setConverting(false);
    }
  }, []);

  useEffect(() => {
    if (!converting) return;
    if (input < 0) return;
    async function getAll() {
      try {
        setIsLoading(true);
        const getInfo = await fetch(
          `${API_URL}?amount=${input}&from=${firstValue}&to=${secondValue}`,
        );
        const data = await getInfo.json();

        const { rates } = data;
        const result = `${input} ${firstValue} = ${rates[secondValue]} ${secondValue}`;
        setOutput(result);
      } catch (err) {
        console.log("Error: ", err);
      } finally {
        setIsLoading(false);
        setConverting(false);
      }
    }
    getAll();
  }, [converting]);

  return (
    <div className="app">
      <h1>Currency Exchange Calculator</h1>

      <div className="converter-container">
        <p className="error"></p>

        <div className="input-group">
          <input
            type="number"
            placeholder="Amount"
            className="input-field"
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="dropdown"
            onChange={(e) => setFirstValue(e.target.value)}
          >
            <option value={"EUR"}>EUR</option>
            {currencies &&
              currencies
                .filter((el) => el != "EUR")
                .map((el) => (
                  <option key={el} value={el}>
                    {el}
                  </option>
                ))}
          </select>
          <span className="arrow">→</span>
          <select
            className="dropdown"
            onChange={(e) => setSecondValue(e.target.value)}
          >
            <option value={"USD"}>USD</option>
            {currencies &&
              currencies
                .filter((el) => el != "USD")
                .map((el) => (
                  <option key={el} value={el}>
                    {el}
                  </option>
                ))}
          </select>
        </div>
        <button className="convert-button" onClick={() => setConverting(true)}>
          Convert
        </button>
        {isLoading && <p className="loading">Converting...</p>}

        <p className="result">{output}</p>
      </div>
    </div>
  );
}

export default App;
