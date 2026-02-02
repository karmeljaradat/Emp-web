import { useState} from "react";
import { IEmployee } from "./Employee.type";
import "./EmployeeForm.style.css";

type Props = {
    onBackBtnClick:()=>void;
    onSubmitClickHandler:(data:IEmployee)=>void;
}

const AddEmployee = (props:Props) =>{
    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [email,setEmail]=useState("");
    const {onBackBtnClick,onSubmitClickHandler}=props;

    const onFirstNameChanged =(e:any) =>{
       setFirstName(e.target.value)
    };
    const onLastNameChanged =(e: any) =>{
       setLastName(e.target.value)
    };
    const onEmailChanged =(e: any) =>{
       setEmail(e.target.value)
    };
    
    const onSubmitBtnClickHandler=(e:any) =>{
        e.preventDefault();
      const data:IEmployee={
        id:new Date().toJSON().toString(),
        firstName: firstName,
        lastName:lastName,
        email:email
      }
      onSubmitClickHandler(data);
      onBackBtnClick();
    };
 return(
 <div className="form-container">
 <div>
    <h3>Add Employee Form</h3>
 </div>
 <form onSubmit={onSubmitBtnClickHandler} >
    <div>
        <label >First Name : </label>
        <input type="text" value={firstName} onChange={onFirstNameChanged} />
    </div>
    <div>
        <label >Last Name : </label>
        <input type="text" value={lastName} onChange={onLastNameChanged} />
    </div>
    <div>
        <label >Email Add  : </label>
        <input type="text" value={email} onChange={onEmailChanged}/>
    </div>
    <div>
        <input type="button" value="Back" onClick={onBackBtnClick} />
        <input type="submit" value="Add Employee" />
    </div>
 </form>
 </div>
)}

export default AddEmployee;