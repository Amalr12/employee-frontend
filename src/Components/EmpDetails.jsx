import React from 'react'
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { deleteEmployeeAPI } from '../Service/allApi';
import ManageEmp from './ManageEmp';

function EmpDetails({emp,setIsEmpAdded,setIsEmpUpdated}) {
  console.log(emp);
 
  

  const handleDelete= async (id)=>{
    // console.log(id);
    try {
      const result = await deleteEmployeeAPI(id)
        console.log(result);
        setIsEmpAdded(result)
        
    } catch (error) {
      console.log(error);
      
    }
    
  }

  return (
    <>
      <div className=' row d-flex respomsive-md'>
        <div className="col-4 text-center shadow rounded-0"><h5>{emp?.Name}</h5></div>
        <div className="col-2 text-center shadow rounded-0"> <h5>{emp?.designation}</h5></div>
        <div className="col-2 text-center shadow rounded-0"><h5>{emp?.salary}</h5></div>
        <div className="col-2 text-center shadow rounded-0"><h5>{emp?.employeeCode}</h5></div>

        <div className="col-2 d-flex text-center">
          <button className='btn btn-primary shadow rounded-0'>
            <ManageEmp empId={emp?.id} setIsEmpUpdated={setIsEmpUpdated} />
          </button>
          <button onClick={()=>handleDelete(emp?.id)} className='btn btn-danger ms-2 shadow rounded-0'>
            <MdDeleteForever />
          </button>
        </div>





      </div>
    </>
  )
}

export default EmpDetails