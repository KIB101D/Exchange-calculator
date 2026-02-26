// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [output, setOutput] = useState(null);
  const [input, setInput] = useState(null);
  const [firstValue, setFirstValue] = useState("USD");
  const [secondValue, setSecondValue] = useState("EUR");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      async function getCurrency() {
        if (!input) return;
        const get = await fetch(
          `https://api.frankfurter.app/latest?amount=${input}&from=${firstValue}&to=${secondValue}`,
        );

        const data = await get.json();
        console.log(data);
        if (data) {
          setOutput(data.rates[secondValue]);
        }
      }
      getCurrency();
    } catch (err) {
      console.error(err);
    }
  }, [input, firstValue, secondValue]);

  return (
    <div className="app">
      <div className="converter">
        <h2>Currency Converter</h2>

        <input
          type="text"
          placeholder="Enter amount"
          onChange={(e) => setInput(e.target.value)}
        />

        <div className="select-group">
          <select onChange={(e) => setFirstValue(e.target.value)}>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="CAD">CAD</option>
            <option value="INR">INR</option>
          </select>

          <span>→</span>

          <select onChange={(e) => setSecondValue(e.target.value)}>
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="CAD">CAD</option>
            <option value="INR">INR</option>
          </select>
        </div>

        <p className="result">
          {input &&
            `${input} ${firstValue} = ${output ?? "..."} ${secondValue}`}
        </p>
      </div>
    </div>
  );
}
