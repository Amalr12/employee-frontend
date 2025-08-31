import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addEmployeeAPI, getEditEmployeeAPI, updateEditEmployeeAPI } from '../Service/allApi';
import { toast } from 'react-toastify';

function ManageEmp({isEdit,setIsEmpAdded,empId,setIsEmpUpdated}) {
   console.log(empId);
  const [show, setShow] = useState(false);


  const [empData, setEmpData] = useState({
    Name: "",
    designation: "",
    salary: "",
    employeeCode: ""
  })
  console.log(empData);
  const handleAddEmplo = async () => {
    const { Name, designation, salary, employeeCode } = empData
    // console.log(Name, designation, salary, employeeCode );
    
    if (!Name || !designation || !salary || !employeeCode) {
      alert(`fill the form completely`)
    } else {
      try {
        const result = await addEmployeeAPI(empData)
        console.log(result);
        setIsEmpAdded(result)
        handleClose()


      } catch (error) {
        console.log(error);

      }
    }
  }

  const getEditEmployeedata = async ()=>{
      try {
        const result = await getEditEmployeeAPI(empId)
        console.log(result);
        setEmpData(result.data)
      } catch (error) {
        console.log(error);
        
      }
        
  }

  const   handleupdateEmplo= async ()=>{
    const { Name, designation, salary, employeeCode } = empData
    // console.log(Name, designation, salary, employeeCode );
    
    if (!Name || !designation || !salary || !employeeCode) {
      alert(`fill the form completely`)
    } else {
      try {
        const result = await updateEditEmployeeAPI(empId,empData)
        console.log(result);
        setIsEmpUpdated(result)
        handleClose()


      } catch (error) {
        console.log(error);

      }
    }
  }

 





  const handleClose = () => setShow(false);
  const handleShow = () =>{
    getEditEmployeedata()
    setShow(true)
  } ;
  return (
    <>
      {isEdit?<Button variant="primary" onClick={handleShow}>
        Add Employee +
      </Button>:
      <Button variant="primary" onClick={handleShow}>
        Edit
      </Button>}

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          {isEdit?
          <Modal.Title>Add Employee Details</Modal.Title>:
          <Modal.Title>Edit Employee Details</Modal.Title>}
        </Modal.Header>
        <Modal.Body>
          <form action="">
            <div>
              <label className='mb-3' htmlFor="">Full Name</label>
              <input onChange={(e) => setEmpData({ ...empData, Name: e.target.value })} className='form-control' type="text" placeholder='Enter Full Name' value={empData?.Name}  />
            </div>
            <div className='mt-3'>
              <label className='mb-3' htmlFor="">Designation</label>
              <input onChange={(e) => setEmpData({ ...empData, designation: e.target.value })} className='form-control' type="text" placeholder='Designation' value={empData?.designation}   />
            </div>
            <div className='mt-3'>
              <label className='mb-3' htmlFor="">Salary</label>
              <input onChange={(e) => setEmpData({ ...empData, salary: e.target.value })} className='form-control' type="text" placeholder='Eg:100000/-' value={empData?.salary}   />
            </div>
            <div className='mt-3'>
              <label className='mb-3' htmlFor="">Employee Code</label>
              <input onChange={(e) => setEmpData({ ...empData, employeeCode: e.target.value })} className='form-control' type="text" placeholder='Employee Code'  value={empData?.employeeCode}  />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Clear
          </Button>

         { isEdit?<Button variant="primary" onClick={handleAddEmplo}>Submit</Button>:
          <Button variant="primary" onClick={()=>handleupdateEmplo(empId)}>Update</Button>}
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ManageEmp