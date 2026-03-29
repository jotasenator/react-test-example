import { useState, type ChangeEvent } from "react";
import { Reservation } from "./Reservation";


export const ClientForm = () => {
  const [inputs, setInputs] = useState({ name: "", checkin: "", checkout: "" });

  const { name, checkin, checkout } = inputs

  const [inputList, setInputList] = useState<{ name: string; checkin: string; checkout: string }[]>([]) 

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit =()=>{
    if(!name || !checkin || !checkout){
      alert("Please fill all the fields")
      return
    }
    setInputList((prev) => [...prev, { name, checkin, checkout }])
    setInputs({ name: "", checkin: "", checkout: "" })
  }
    

  return (
    <>
      <div className='form'>
        <h1>Client Form</h1>
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={name}
          onChange={handleChange}
        />
        <input
          type="date"
          placeholder="check In date"
          name="checkin"
          value={checkin}
          onChange={handleChange}
        />
        <input
          type="date"
          placeholder="check Out date"
          name="checkout"
          value={checkout}
          onChange={handleChange}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>
      <div>
        <Reservation infoList={inputList} />
      </div>
    </>
  );
};
