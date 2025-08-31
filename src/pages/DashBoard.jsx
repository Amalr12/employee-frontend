import React from 'react'
import { Link } from 'react-router-dom'
import { FaUsers } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";



function DashBoard({emp}) {

  
  return (
    <>
      <div className=''>
        <div className="row mt-5 ">
          <div className="col-md-3  border-0 rounded shadow" style={{ height: "auto" }}>
            <div className=' border-0 shadow mt-5'>
              <Link style={{ textDecoration: 'none', color: 'black' }} to={"/dashboard"}><h4 > DashBoard</h4></Link>
            </div>
            <div className=' border-0 shadow'>
              <Link style={{ textDecoration: 'none', color: 'black' }} to={"/addemp"}><h4 > Employee Details</h4></Link>
            </div>
            <div className=' border-0 shadow'>
              <Link style={{ textDecoration: 'none', color: 'black' }} to={"/departments"}><h4 >Departments</h4></Link>
            </div>
            
           

          </div>
          <div className="col-md-9">
           <div className="dashboard-container">
            <div className="col-md-4 bg-success text-white border-0 rounded shadow  d-flex  justify-content-center align-items-center" style={{width:"100%",height:"40vh"}}>
              <h3>Total Employees  <FaUsers /><br /><br /><strong><center>46</center></strong></h3>
            </div>
            <div className="col-md-4 bg-primary text-white border-0 rounded shadow d-flex justify-content-center align-items-center" style={{width:"100%",height:"40vh"}}>
              <h3>Departments  <FaGraduationCap /><br /><br /><strong><center>4</center></strong></h3>
              
            </div>
           <div className="col-md-4 bg-warning text-white border-0 rounded shadow d-flex justify-content-center align-items-center" style={{width:"100%",height:"40vh"}}>
              <h3>Attendance  <FaUserEdit /><br /> <br /><strong><center>38</center></strong></h3>
            </div>
           </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default DashBoard