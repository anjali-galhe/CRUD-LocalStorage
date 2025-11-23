import React, { useState, useEffect } from "react";
import "./app.css";
import { EmployeeData } from "./EmployeeData";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [data, setData] = useState([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [designation, setDesignation] = useState('');
  const [salary, setSalary] = useState(0);
  const [id, setid] = useState(0);
  const [isUpdate, setIsUpdate] = useState(false);

  
 useEffect(() => {
  const storedData = JSON.parse(localStorage.getItem("employees"));
  if (storedData && storedData.length > 0) {
    setData(storedData);
  } else {
    setData(EmployeeData);
  }
}, []);

useEffect(() => {
  if (data.length > 0) {   
    localStorage.setItem("employees", JSON.stringify(data));
  }
}, [data]);

  const handleEdit = (id) => {
    const dt = data.filter((item) => id === item.id);
    if (dt.length > 0) {
      setIsUpdate(true);
      setid(id);
      setFirstName(dt[0].firstName);
      setLastName(dt[0].lastName);
      setEmail(dt[0].email);
      setSalary(dt[0].salary);
      setDesignation(dt[0].designation);
    }
  };

  const handleDelete = (id) => {
    if (id > 0) {
      if (window.confirm("Are you sure you want to delete the record?")) {
        const dt = data.filter((item) => item.id !== id);
        setData(dt); 
      }
    }
  };

  const handleSave = (e) => {
    let error = '';

    if (firstName === '') error += 'first name is required\n ';
    if (lastName === '') error += 'last name is required\n ';
    if (email === ''){ error += 'email is required\n ';

    }else if (!/@/.test(email)){
      error += 'email format is invalid(must contain @)\n';
    }
  
    if (designation === '') error += 'designation is required\n ';
    if (salary <= 0) error += 'salary is required\n ';

    if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
    }

    e.preventDefault();

    const dt = [...data];
    const newObject = {
      id: data.length + 1,
      firstName,
      lastName,
      email,
      designation,
      salary,
    };

    dt.push(newObject);
    setData(dt);  
    handleClear();
  };

  const handleUpdate = () => {
    const index = data.map((item) => item.id).indexOf(id);
    const dt = [...data];

    dt[index].firstName = firstName;
    dt[index].lastName = lastName;
    dt[index].email = email;
    dt[index].designation = designation;
    dt[index].salary = salary;

    setData(dt); 
    handleClear();
  };

  const handleClear = () => {
    setid(0);
    setFirstName('');
    setLastName('');
    setEmail('');
    setSalary('');
    setDesignation('');
    setIsUpdate(false);
  };

  return (
    <div className="container">
    <div className="crud">
      <h2> CRUD </h2>
    </div>
    <div className="App">
      

      <div className="input">
        <div>
          <label>
            First Name:
            <input
              type="text"
              placeholder="Enter first Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            Last Name:
            <input
              type="text"
              placeholder="Enter Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            E-mail:
            <input
              type="text"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            Designation:
            <input
              type="text"
              placeholder="Enter Designation"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            Salary:
            <input
              type="number"
              placeholder="Enter Salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />
          </label>
        </div>

        {!isUpdate ? (
          <button className="btnu" onClick={(e) => handleSave(e)}>Save</button>
        ) : (
          <button className="btnu" onClick={handleUpdate}>Update</button>
        )}

        <button className="btn3" onClick={handleClear}>Clear</button>
      </div>

      <h2>Employee Data</h2>

      <table className="table table-hover">
        <thead>
          <tr>
            <td>Sr. No</td>
            <td>Id</td>
            <td>First Name</td>
            <td>Last Name</td>
            <td>E-mail</td>
            <td>Designation</td>
            <td>Salary</td>
            <td>Action</td>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.id}</td>
              <td>{item.firstName}</td>
              <td>{item.lastName}</td>
              <td>{item.email}</td>
              <td>{item.designation}</td>
              <td>{item.salary}</td>

              <td>
                <button className="btn4" onClick={() => handleEdit(item.id)}>Edit</button>
                <button className="btn2" onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
    </div>
  );
}

export default App;
