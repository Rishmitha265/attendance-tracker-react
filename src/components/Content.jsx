import React, { useState } from "react";
import styled from "styled-components";

const Main = styled.main
`
  padding: 20px;
`;

let button=styled.button
`  padding: 10px 20px;
  background-color: #007bff;`

const Cotent=() => {
    `color:violet;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1)`;
};

function Content(){

    const [attended, setAttended] = useState("");
    const [total, setTotal] = useState("");
    const [percentage, setPercentage] = useState(0);


function percentageCalculate(){

    if (total>0){
        let result=(attended/total)*100;
        setPercentage(result);
    }
    else{
        alert("Total number of classes must be greater than 0.");
    }}


    
    return(
        <main>
            <h2>ATTENDANCE CALCULATION</h2>

            <div>

                <label>Students class Attended</label>
                <input
                type="number"
                placeholder="Enter the number"
                value={attended}
                onChange={(e)=>setAttended(e.target.value)}
                />
            </div>

            <div>
                <label>Total number of classes</label>
                <input
                    type="number"
                    placeholder="Enter the number"
                    value={total}
                    onChange={(e)=>setTotal(e.target.value)}
                />
            </div>

            <button onClick={percentageCalculate}>
                Calculate Percentage
            </button>

            <h3>Attendance Percentage: {percentage.toFixed(2)}%</h3>

            <h3 style={{ color: percentage >= 75 ? "green" : "red" }}>

                {percentage >=75? "Eligible ✅": "Shortage ❌"}
            </h3>
        </main>
    );
}
    

export default Content;