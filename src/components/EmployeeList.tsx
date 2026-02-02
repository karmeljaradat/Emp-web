import { useState } from "react";
import "./Employee.style.css";
import { IEmployee } from "./Employee.type";
import EmployeeModal from "./EmployeeModal";

type Props = {
  list: IEmployee[];
  onDeleteClickHandler: (data: IEmployee) => void;
  onEdit : (data: IEmployee) => void;
};
const EmployeeList = (props: Props) => {
  const { list, onDeleteClickHandler,onEdit } = props;
  const [showModal, setShowModal] = useState(false);
  const [dataShow, setDataShow] = useState(null as IEmployee | null);
  
  const viewEmployee = (data : IEmployee) => {
    setDataShow(data);
    setShowModal(true);
  };

  const onCloseModal = () => {
  setShowModal(false);
  setDataShow(null);
};

  return (
    <div>
      <article>
        <h3 className="list-header">Employee List</h3>
      </article>
      <table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {list.map((employee) => (
      <tr key={employee.id}>
        <td>{`${employee.firstName} ${employee.lastName}`}</td>
        <td>{employee.email}</td>
        <td>
          <div>
            <input
              type="button"
              value="View"
              onClick={() => viewEmployee(employee)}
            />
            <input
              type="button"
              value="Edit"
              onClick={() => onEdit(employee)}
            />
            <input
              type="button"
              value="Delete"
              onClick={() => onDeleteClickHandler(employee)}
            />
          </div>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      {showModal && dataShow !==null && (
       <EmployeeModal onClose={onCloseModal} data={dataShow} />)}
    </div>
  );
};

export default EmployeeList;
