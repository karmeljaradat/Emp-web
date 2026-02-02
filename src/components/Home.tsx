import { IEmployee, PageEnum } from './Employee.type';
import {useEffect, useState} from 'react';
import "./Home.style.css";
import EmployeeList from "./EmployeeList";
import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";

const Home = () => {
    const [employeeList, setEmployeeList] = useState<IEmployee[]>([]);
    const [showPage,setShowPage]=useState(PageEnum.list);
    const [dataEdit,setDataEdit]=useState({} as IEmployee);

useEffect(() => {
  const listInString = window.localStorage.getItem("EmployeeList");

  if (listInString) {
    const parsed = JSON.parse(listInString);

    if (Array.isArray(parsed)) {
      _setEmployeeList(parsed);
    } else {
      _setEmployeeList([]);
    }
  }
}, []);

    const onAddEmployeeClickHand=()=>{
     setShowPage(PageEnum.add);
    };
    const showListPage=()=>{
        setShowPage(PageEnum.list);
    };

    const _setEmployeeList = (list: IEmployee[])=>{
        setEmployeeList(list);
        window.localStorage.setItem("EmployeeList", JSON.stringify(list))
    };
    const addEmployeeHand= (data: IEmployee) => {
        _setEmployeeList([...employeeList,data]);
    };

    const deleteEmployee = (data: IEmployee) => {
        const indexToDelete=employeeList.indexOf(data);
        const tempList=[...employeeList];

        tempList.splice(indexToDelete,1);
        _setEmployeeList(tempList);
    };

    const editEmployeeData = (data: IEmployee)=>{
        setShowPage(PageEnum.edit);
        setDataEdit(data);
    };

    const updateData=(data:IEmployee)=>{
        const filteredData= employeeList.filter(x => x.id === data.id)[0];
        const indexOfRecord=employeeList.indexOf(filteredData)
        const tempData = [...employeeList];
tempData[indexOfRecord] = data;
_setEmployeeList(tempData);

    };

    return( <>
    <article className="article-header">
        <header>
            <h1>Simple CRUD Application</h1>
        </header>
    </article>
    <section className="section-content">
        {showPage=== PageEnum.list &&(
        <>
        <input type="button" 
        value="Add Employee" 
        onClick={onAddEmployeeClickHand} 
        className="add-employee-btn" />
        <EmployeeList list={employeeList} 
        onDeleteClickHandler={deleteEmployee}
        onEdit={editEmployeeData}
        />
       </>
       )}
        {showPage === PageEnum.add && 
        (<AddEmployee onBackBtnClick={showListPage}
            onSubmitClickHandler={addEmployeeHand} />    
        )}
            
         {showPage === PageEnum.edit && 
        (<EditEmployee data={dataEdit} onBackBtnClick={showListPage} onUpdateClickHand={updateData} />    
        )}
    </section>
    </>
);};

export default Home;
