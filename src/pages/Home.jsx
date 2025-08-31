import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  return (
    <>
      <section className="hero-section  bg-light">
        <div className="hero-overlay transparent">
          <h1 className="mb-3" style={{ fontStyle: "normal" }}>Employee Management System</h1>
          <p className="mb-4">Manage Your Global Employee Details</p>
          <button onClick={() => navigate("/dashboard")} href="#" className="btn btn-primary px-4 py-2">Go To Dashboard</button>
        </div>
      </section>
     <section id="about" className="mt-5">
  <h1>Welcome to Employee Management System</h1>
  <div className="row mt-5">
    {/* Text Section */}
    <div className="col-12 col-md-6">
      <p className="text-align-justify">
        Employee management that uses coaching to motivate and build trust with workers can unlock enormous human potential. 
        Yet, communication tactics alone may fall short in the face of multi-generational workforces, rising numbers of 
        freelance workers and complex regulations. Technology, whether it's workforce management software or a human capital 
        management solution, can often help business leaders maintain productivity more effectively in rapidly changing 
        environments. Employee management is the process by which employers ensure workers perform their jobs to the best 
        of their abilities so as to achieve business goals. It typically entails building and maintaining healthy relationships 
        with employees, as well as monitoring their daily labor and measuring progress. In this way, employers can identify 
        opportunities for improvement and recognize achievements.
      </p>
    </div>

    {/* Image Section */}
    <div className="col-12 col-md-6">
      <img
        src="https://www.adp.com/-/media/adp/resourcehub/rh2/images/insight/img/employee-mgmt-800px.jpg?rev=6f652ef6fdc54eac8c47e0fb640d3c8b&hash=3F9E84055C0987255EA81E3C1D9B7EFE"
        alt="Employee Management"
        className="img-fluid rounded"
      />
    </div>
  </div>
</section>
    </>
  )
}

export default Home