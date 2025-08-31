import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import PageNotFound from './pages/PageNotFound'
import DashBoard from './pages/DashBoard'
import Header from './Components/Header'
import Footer from './Components/Footer'


import AddEmp from './Components/AddEmp'
import ManageEmp from './Components/ManageEmp'
import EmpDetails from './Components/EmpDetails'
import { ToastContainer } from 'react-bootstrap'
import Departments from './Components/Departments'

function App() {

  return (
    <>
    <Header/>
     <Routes>
      
      <Route path='/' element={<Home/>}/>
      <Route path='*' element={<PageNotFound/>}/>
      <Route path='/dashboard' element={<DashBoard/>}/>
       <Route path='/addemp' element={<AddEmp/>}/>
       <Route path='/manageemp' element={<ManageEmp/>}/>
       <Route path='/empdetails' element={<EmpDetails/>}/>
       <Route path='/departments' element={<Departments/>}/>
     </Routes>
      <Footer/>
       {/* <ToastContainer
        position="top-center"
        autoClose={5000}
        theme="colored"
      /> */}
    </>
   
  )
}

export default App
