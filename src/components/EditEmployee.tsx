import { useState} from "react";
import { IEmployee } from './Employee.type';
import "./EmployeeForm.style.css";

type Props ={
  data: IEmployee;
  onBackBtnClick:()=>void;
  onUpdateClickHand:(data:IEmployee)=>void;

}
const EditEmployee = (props:Props) =>{
  const {data,onBackBtnClick,onUpdateClickHand}=props;

  const [firstName,setFirstName]=useState(data.firstName);
  const [lastName,setLastName]=useState(data.lastName);
  const [email,setEmail]=useState(data.email);
const onFirstNameChanged =(e: any) =>{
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
      const updateData:IEmployee={
        id:data.id,
        firstName: firstName,
        lastName:lastName,
        email:email
      }
      onUpdateClickHand(updateData);
      onBackBtnClick();
    };

return (
  <div className="form-container">
    <h3>Edit Employee Form</h3>

    <form onSubmit={onSubmitBtnClickHandler}>
      <div>
        <label>First Name:</label>
        <input
          id="firstName"
          type="text"
          value={firstName}
          onChange={onFirstNameChanged}
          required
        />
      </div>

      <div>
        <label>Last Name:</label>
        <input
          id="lastName"
          type="text"
          value={lastName}
          onChange={onLastNameChanged}
          required
        />
      </div>

      <div>
        <label>Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={onEmailChanged}
          required
        />
      </div>

      <div>
        <input type="button" value="Back" onClick={onBackBtnClick} />
        <input type="submit" value="Update Employee" />
      </div>
    </form>
  </div>
);
};

export default EditEmployee;