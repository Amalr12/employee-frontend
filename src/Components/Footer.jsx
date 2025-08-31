import React from 'react'
import { FiInstagram } from "react-icons/fi";
import { BsTwitterX } from "react-icons/bs";
import { IoLogoFacebook } from "react-icons/io";

function Footer() {
  return (
    <>
     <div className=" bg-dark text-white ">
        <div className="row mt-5">
          <div className="col-3 mt-md-3 ">
            <h2>Employee Management System</h2>
            <p className=''>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur harum sapiente, porro impedit mollitia unde officia totam similique commodi tempora repudiandae error officiis magnam cum maiores dolorum suscipit reiciendis fuga?</p>
          </div>
          <div className="col-md-3 mt-3">
            <h2>Departments</h2>
            <ul>
              <li><a href="" className='text-white text-decoration-none'>
              Human Resources</a></li>
              <li><a href="" className='text-white text-decoration-none'>Technical support</a></li>
              <li><a href="" className='text-white text-decoration-none'>Administration</a></li>
              <li><a href="" className='text-white text-decoration-none'>Project Management</a></li>
            </ul>
          </div>
          <div className="col-md-3 mt-3">
            <h2>More</h2>
            <ul>
              <li><a href="" className='text-white text-decoration-none'>Employees</a></li>
              <li><a href="" className='text-white text-decoration-none'>FAQs</a></li>
              <li><a href="" className='text-white text-decoration-none'>About Us</a></li>
            </ul>

          </div>
          <div className="col-md-3 mt-3 ">
            <h2>Contact Us</h2>
            <div className='d-flex justify-content-between align-items-center mt-5 mx-4'>
              <IoLogoFacebook className='fs-2' />
              <FiInstagram className='fs-2' />
              <BsTwitterX className='fs-2' />
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Footer