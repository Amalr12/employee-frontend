import React from 'react'
import { Link } from 'react-router-dom'

function Departments() {
    return (
        <>
            <div className=''>
                <div className="row mt-5 " >
                    <div className="col-12 col-md-3 border-0 rounded shadow p-3 " style={{ height: "auto" }}>
                        <div className=' border-0 shadow mt-3 '>
                            <Link style={{ textDecoration: 'none', color: 'black' }} to={"/dashboard"}><h4 > DashBoard</h4></Link>
                        </div>
                        <div className=' border-0 shadow'>
                            <Link style={{ textDecoration: 'none', color: 'black' }} to={"/addemp"}><h4 >Employee Details</h4></Link>
                        </div>
                        <div className=' border-0 shadow'>
                            <Link style={{ textDecoration: 'none', color: 'black' }} to={"/departments"}><h4 >Departments</h4></Link>
                        </div>



                    </div>
                    <div className="col-md-9">
                        <h1 className='text-center'>Departments</h1>
                        <div className="department-container mt-5">
                            <div className='md'>
                                <div>
                                    <h4 className='text-center'>Human Resources</h4>
                                </div>
                                <div className='d-flex flex-column flex-md-row gap-3 mt-4 align-items-center'>
                                    <div>
                                        <img src="https://hr.kenjo.io/hubfs/main-functions-of-a-human-resource-department.jpg" alt="" style={{ width: "80vh" }} />
                                    </div>
                                    <div className='mt-5'>
                                        <h6>Head - Kevin Puthussery</h6>
                                        <h6>TL's - Amal,thanzeel,rishi</h6>
                                        <p className=''>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur asperiores eveniet perspiciatis quis! Dolores autem veniam voluptatem expedita officia inventore natus blanditiis nostrum placeat, est eius magnam obcaecati ut accusantium!</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="department-container mt-5">
                            <div className=''>
                                <div>
                                    <h4 className='text-center'>Technical Support</h4>
                                </div>
                                <div className='d-flex flex-column flex-md-row gap-3 mt-4 align-items-center'>
                                    <div>
                                        <img src="https://www.flexjobs.com/blog/wp-content/uploads/2020/05/16135325/TechSupportRep.png" alt="" style={{ width: "80vh" }} />
                                    </div>
                                    <div className='mt-5'>
                                        <h6>Head - Amaldas</h6>
                                        <h6>TL's - rizwan,thanzeel,rishi</h6>
                                        <p className=''>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur asperiores eveniet perspiciatis quis! Dolores autem veniam voluptatem expedita officia inventore natus blanditiis nostrum placeat, est eius magnam obcaecati ut accusantium!</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="department-container mt-5">
                            <div className=''>
                                <div>
                                    <h4 className='text-center'>Administration</h4>
                                </div>
                                <div className='d-flex flex-column flex-md-row gap-3 mt-4 align-items-center'>
                                    <div>
                                        <img src="https://www.hrmfunction.com/wp-content/uploads/2022/10/Functions-of-Administration-Department.jpg" alt="" style={{ width: "80vh" }} />
                                    </div>
                                    <div className='mt-5'>
                                        <h6>Head - Kevin Puthussery</h6>
                                        <h6>TL's - Amal,thanzeel,rishi</h6>
                                        <p className=''>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur asperiores eveniet perspiciatis quis! Dolores autem veniam voluptatem expedita officia inventore natus blanditiis nostrum placeat, est eius magnam obcaecati ut accusantium!</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="department-container mt-5">
                            <div className=''>
                                <div>
                                    <h4 className='text-center'>Project Management</h4>
                                </div>
                                <div className='d-flex flex-column flex-md-row gap-3 mt-4 align-items-center'>
                                    <div>
                                        <img src="https://media.licdn.com/dms/image/v2/D4E12AQH2WPk8J5rBvw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1714727335034?e=2147483647&v=beta&t=35EN8cJ5vQ-VDyF1y24xTGCbYMKfX6em8lNH9ciNOEg" alt="" style={{ width: "80vh" }} />
                                    </div>
                                    <div className='mt-5'>
                                        <h6>Head - Rishi</h6>
                                        <h6>TL's - Amal,thanzeel,kevin</h6>
                                        <p className=''>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur asperiores eveniet perspiciatis quis! Dolores autem veniam voluptatem expedita officia inventore natus blanditiis nostrum placeat, est eius magnam obcaecati ut accusantium!</p>
                                    </div>
                                </div>

                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </>
    )
}

export default Departments