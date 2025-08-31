import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
    const navigate = useNavigate()
    return (
        <>

            {/* <Navbar className='navbar md:p-5 ' bg="dark" data-bs-theme="dark" style={{width:"auto"}}>
                <Container className='d-flex justify-content-between'>
                    <div className='d-flex justify-content-between '>
                        <div>
                         <img src="https://png.pngtree.com/png-vector/20210924/ourmid/pngtree-teamwork-flat-icon-png-image_3953902.png" alt="" style={{width:"50px", height:"50px"}} />
                        </div>
                       <div className='ms-3 pt-2'>
                             <Navbar.Brand href="#home">Employee Management System</Navbar.Brand>
                       </div>
                       
                    </div>

                    <div>
                        <Nav className="me-auto md-d-flex" expand>
                            <Link to={"."} style={{textDecoration:"none",color:"white"}}><Nav.Link href="#home">Home</Nav.Link></Link>
                           <Link to={"/"} style={{textDecoration:"none",color:"white"}}><Nav.Link href="#about">About</Nav.Link></Link>
                            <Link to={"/"} style={{textDecoration:"none",color:"white"}}><Nav.Link href="#contact">Contact</Nav.Link></Link>
                        </Nav>
                    </div>

                </Container>
            </Navbar> */}
            <Navbar bg="dark" variant="dark" expand="md" sticky="top" className="p-3">
                <Container>
                    {/* Logo & Brand */}
                    <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
                        <img
                            src="https://png.pngtree.com/png-vector/20210924/ourmid/pngtree-teamwork-flat-icon-png-image_3953902.png"
                            alt="logo"
                            style={{ width: "40px", height: "40px" }}
                            className="me-2"
                        />
                        Employee Management System
                    </Navbar.Brand>

                    {/* Toggle button for mobile */}
                    <Navbar.Toggle aria-controls="navbarResponsive" />

                    {/* Links */}
                    <Navbar.Collapse id="navbarResponsive">
                        <Nav className="ms-auto">
                            <Nav.Link as={Link} to="/">Home</Nav.Link>
                            <Nav.Link as={Link} to="/">About</Nav.Link>
                            <Nav.Link as={Link} to="/">Contact</Nav.Link>
                            <Nav.Link as={Link} to="/">Sign In</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>





        </>
    )
}

export default Header