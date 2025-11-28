import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [allowNumber, setAllowNumber] = useState(false);
  const [allowChar, setAllowChar] = useState(false);
  const [length, setLength] = useState(6);

  const passRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM";

    if (allowNumber) str += "12345678990";
    if (allowChar) str += "₹`~!@#$%^&*()-_=+[{]}|;:',<.>/?";

    for (let i = 1; i <= length; i++) {
      const index = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [allowNumber, allowChar, length, setPassword]);

  useEffect(() => {
    generatePassword();
  }, [length, allowChar, allowNumber, generatePassword]);

  const copyPassword = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <div className="bg-black w-full h-full text-white flex items-center justify-center p-50">
      <div className="bg-gray-700 px-4 py-2 rounded-lg grid gap-3">
        <h1 className="text-center font-bold text-xl underline italic">
          PASSWORD GENERATOR
        </h1>
        <div>
          <input
            type="text"
            value={password}
            className="bg-white text-black p-2 my-2 roundedl-lg w-[80%]"
            placeholder="Password"
            readOnly
            ref={passRef}
          />
          <button
            className="bg-blue-600 p-2 hover:cursor-pointer shadow-md hover:bg-blue-500 hover:rounded-sm w-[20%]"
            onClick={copyPassword}
          >
            Copy
          </button>
        </div>
        <div className="flex gap-3 items-center ">
          <input
            type="range"
            min={6}
            max={50}
            className=""
            value={length}
            onChange={(e) => {
              setLength(e.target.value);
            }}
          />
          <label>Length: {length}</label>
          <input
            type="checkbox"
            defaultChecked={allowNumber}
            onChange={() => {
              setAllowNumber((prev) => !prev);
            }}
          />
          <label>Number</label>
          <input
            type="checkbox"
            defaultChecked={allowChar}
            onChange={() => {
              setAllowChar((prev) => !prev);
            }}
          />
          <label>Character</label>
        </div>
      </div>
    </div>
  );
}

export default App;
