import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import img1 from '/JS/ph3.jpg';
import { TbClearAll } from 'react-icons/tb';

export const Bmiapp = () => {
    const [height,setHeight] = useState();
    const [weight,setWeight] = useState();
    const [bmi,setBmi] = useState();
    const [status,setStatus] = useState();
    const [error,setError] = useState();

    function btn2(){
        setHeight("");
        setWeight("");
        setBmi("");
        setStatus("");
    }

    function btn1(){
        const ht = /^\d+$/.test(height);
        const wt = /^\d+$/.test(weight);
        

        if(ht && wt) {
            var Height = height/100;
            var Bmi = weight/(Height*Height);
            setBmi(Bmi.toFixed(2));
            if (Bmi < 18.5) {
                setStatus("Under Weight");
            }
            else if (Bmi >= 18.5 && Bmi < 24.5) {
                setStatus("Normal Weight");
            }
            else if (Bmi >= 25 && Bmi < 29.5) {
                setStatus("Over Weight");
            }
            else if (Bmi >= 30 && Bmi < 39.5) {
                setStatus("Obese");
            }
            else{
                setStatus("Over Obese");
            }
            setError(null);
        }else{
            setBmi(null);
            setStatus("");
            setError("This is invalid data. Please provide valid data!");
        }
    }
  return (
    <div id='A1' className='card text-center'>
        <div className="A3">
            <div id="a1" className=''><img src={img1} alt="img" /></div>
        <div id="A2" className='card border border-0 rounded-0'>
            <div id="a2" className='card-body'><h2 id="a3">BMI CALCULATOR</h2></div>
             {error && <div className="" id="error">{error}</div>}
        <div id="a4" className='card-body'>
            <label>Height : </label>
            <input placeholder='Enter your Height' value={height} onChange={(e) => setHeight(e.target.value)}></input>
        </div>
        <div id="a5" className='card-body'>
            <label>weight :</label>
            <input className='' placeholder='Enter your weight' value={weight} onChange={(e) => setWeight(e.target.value)}></input>
        </div>
        <div id="a6" className='card-body'>
            <button id='b1' className='btn btn-outline-info border border-2 border-warning' onClick={btn1}>Calculate BMI</button>
            <button id='b2' className='btn ms-3 btn-outline-danger' onClick={btn2}>Clear</button>
        </div>
        {bmi && <div id="a7" className='card-body border border-2 border-success rounded-4'>
            <p id="a8" className='lead-1 '>Your BMI is : {bmi}</p>
            <p id="a9" className='lead-1'>Status : {status}</p>
        </div>}
        </div>
        </div>
    </div>
  )
}
