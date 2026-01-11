import { useState, useCallback,useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

// For Copinmg an thing or an String ion thr We have ref hook in the Hooks Which helps us to copy things 
// useCallback creates a function that runs only when you explicitly call it (like a normal function). Dependency changes do NOT trigger execution — they only recreate the function.
function App() {
  // These is For default VAlue 8
  const [Length, SetLength] = useState(8);
  // these two Hooks is for two Check Boxes that We HAve Here
  const [NumberAllowed, SetNumberAllowed] = useState(false);
  const [CharcterAllowed, SetCharcterAllowed] = useState(false);
  const [passWord, SetPassword] = useState();
  //Here we will be Using Callback becuase it helps us re-Render the Function Whenever its dependencies Changes

  // useEffect runs automatically when its dependencies change, regardless of whether the user calls anything or not.

  const Password = useCallback(() => {
    let pass = "";
    let String = "ABCDAFGFIGKLMNOPQRSTUVWSYZaabcdefghijklmnopqrstuvwsyz";
    if (NumberAllowed) {
      String += "0123456789";
    }

    if (CharcterAllowed) {
      String += "@!#$%^&*?~";
    }

    for (let i = 1; i <= Length; i++) {
      let char = Math.floor(Math.random() * String.length + 1);
      pass += String.charAt(char);
    }
    SetPassword(pass);
  }, [Length, NumberAllowed, CharcterAllowed, SetPassword]); // Here doubt will be why did i use theseset password

  useEffect(()=>{Password()},[Length,NumberAllowed,CharcterAllowed,Password])
  return (
    <>
      <div className="Container">
        <h1> PassWord-Generator</h1>
        <div className="SmallContainer">
          <input type="text"
            value={passWord}
             placeholder="password" />

          <button>Copy</button>
        </div>

        <div className="Checkboxes">
          <input type="range" 
           min={8}
           max={100}
           value={Length} 
            onChange={(e)=>{SetLength(e.target.value)}}/>
          <label> Length:{Length}</label>

          <input type="checkbox"
          defaultChecked={NumberAllowed}
           onChange={()=>{
            SetNumberAllowed((prev)=>!prev)
           }}/>
          <label>Numbers</label>
          <input type="checkbox" 
          defaultChecked={CharcterAllowed}
           onChange={()=>{
            SetCharcterAllowed((prev)=>!prev)
           }}/>
          <label>Charcters</label>
        </div>
      </div>
    </>
  );
}

export default App;
