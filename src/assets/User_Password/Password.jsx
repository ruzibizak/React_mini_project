import React, { useState } from 'react'

function Password() {

    const[password,setpassword]=useState("");
    const[valid,setvalidpassword]=useState(false);
    const passlength= password.length>=8;
   const hasUppercase = password.split("").some(char => char >= "A" && char <= "Z");
    const hasLowercase = password.split("").some(char => char >= "a" && char <= "z");
    const hasDigit = password.split("").some(char => char >= "0" && char <= "9");
    const hasSpecialChar= password.split('').some(char => 
       ! (char >= "A" && char <= "Z" )&&
         ! (char >= "a" && char <= "z") &&
            ! (char >= "0" && char <= "9")
    );

    const isValid = passlength && hasUppercase && hasLowercase && hasDigit && hasSpecialChar;
    const handlesubmit=()=>{
        if(isValid){
            setvalidpassword(true);
            alert("Password is valid");
        } 
        else{
            setvalidpassword(false);
            alert("Password is invalid");
        }
    }
  return (
    <div>
          <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Password Strength Checker
      </h1>

      {/* Password input with eye */}
      <div className="flex items-center border rounded-md overflow-hidden mb-4">
        <input
          type="password"
          onChange={(e)=> setpassword(e.target.value)}
          placeholder="Enter password"
          className="flex-1 px-4 py-2 focus:outline-none"
        />
        <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300">
          Show
        </button>
      </div>

      {/* Password requirements */}
      <ul className="mb-4 space-y-2">
        <li className="flex items-center gap-2">
          <input type="checkbox" checked={passlength} readOnly className="accent-green-500" />
          <span>At least 8 characters</span>
        </li>
        <li className="flex items-center gap-2">
          <input type="checkbox" checked={hasUppercase} readOnly className="accent-green-500" />
          <span>Contains uppercase character</span>
        </li>
        <li className="flex items-center gap-2">
          <input type="checkbox" checked={hasLowercase} readOnly className="accent-green-500" />
          <span>Contains lowercase character</span>
        </li>
        <li className="flex items-center gap-2">
          <input type="checkbox"  checked={hasDigit}readOnly className="accent-green-500" />
          <span>Contains a digit</span>
        </li>
        <li className="flex items-center gap-2">
          <input type="checkbox"  checked={hasSpecialChar}readOnly className="accent-green-500" />
          <span>Contains a special character</span>
        </li>
      </ul>

      {/* Submit button */}
      <button className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition" onClick={handlesubmit}>
      
        Submit
      </button>

      {/* Display created password */}
      <p className="mt-4 text-center font-semibold text-gray-700">
  Created password:{" "}
  <span className="text-red-500">
    {valid ? password : "********"}
  </span>
</p>

    </div>
    </div>
  )
}

export default Password