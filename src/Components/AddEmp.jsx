import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import ManageEmp from './ManageEmp';
import EmpDetails from './EmpDetails';
import { getEmployeeAPI } from '../Service/allApi';

function AddEmp() {
  const [empData, setEmpData] = useState([])
  const [isEmpAdded,setIsEmpAdded]=useState()
  const [isEmpUpdated,setIsEmpUpdated]=useState()

  const getAllEmpData = async () => {
    try {
      const result = await getEmployeeAPI()
      console.log(result);
      setEmpData(result.data)

    } catch (error) {

    }
  }
  console.log(empData);


  useEffect(() => {
    getAllEmpData()
    
  }, [isEmpAdded,isEmpUpdated])
  return (
    <>
      <div className="">
        <div className="row">
          <div className="col-md-3  shadow rounded-0" style={{ height: "auto" }}>
            <div className=' border-0 shadow mt-5'>
              <Link style={{ textDecoration: 'none', color: 'black' }} to={"/dashboard"}><h4 > DashBoard</h4></Link>
            </div>
            <div className=' border-0 shadow'>
              <Link style={{ textDecoration: 'none', color: 'black' }} to={"/addemp"}><h4 >  Employee Details</h4></Link>
            </div>
            <div className=' border-0 shadow'>
              <Link style={{ textDecoration: 'none', color: 'black' }} to={"/departments"}><h4 >Departments</h4></Link>
            </div>
          </div>
          <div className="col-9 mt-5">
            <div className='d-flex justify-content-between m-3'>
              <h1>Employee Details</h1>
              <ManageEmp isEdit={true} setIsEmpAdded={setIsEmpAdded}/>
            </div>

            <div className="row mt-5 mb-3">
              <div className="col-4 shadow rounded-0 text-success text-center"><h3>Name</h3></div>
              <div className="col-2 shadow rounded-0 text-success text-center"><h3>Designation</h3></div>
              <div className="col-2 shadow rounded-0 text-success text-center"><h3>Salary</h3></div>
              <div className="col-2 shadow rounded-0 text-success text-center"><h3>Emp ID</h3></div>
              <div className="col-2 shadow rounded-0 text-success text-center"><h3>Action</h3></div>
            </div>
            <div className='row mt-5'>
              
                {
                    empData?.length>0 ? (
                        empData?.map((emp)=>(
                            <div className="mt-3">
                                <EmpDetails emp={emp} setIsEmpAdded={setIsEmpAdded}  setIsEmpUpdated={setIsEmpUpdated} />
                            </div>
                        ))): 
                    <h4 className='text-center text-danger w-100'>no Employees Added</h4>
                }

              <div>
                
              </div>
              
            </div>


          </div>

        </div>
      </div>
    </>
  )
}

export default AddEmp