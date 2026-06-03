import { Component } from "react";
import Home from "../Pages/Home.js";
import About from "../Pages/About.js";
import Blog from "../Pages/Blog.js";
import Contacts from "../Pages/Contacts.js";
import {
  Container,
  Navbar,
  Nav,
  Form,
  FormControl,
  Button,
} from "react-bootstrap";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import logo from "./logo.svg";

export default class Header extends Component {
  render() {
    return (
      <div className="">
        <Router>
          <Navbar
            fixed="top"
            collapseOnSelect
            expand="md"
            variant="dark"
            style={{ backgroundColor: "rgb(199, 170, 9)" }}
          >
            <Container>
              <Navbar.Brand href="/">
                <img
                  src={logo}
                  height="30"
                  width="30"
                  className="d-inline-block align-top"
                  alt="Logo"
                />{" "}
                React Site
              </Navbar.Brand>
              <Navbar.Toggle aria-controls="responsive-navbar-nav" />
              <Navbar.Collapse id="responsive-navbar-nav">
                <Nav className="me-auto">
                  <Nav.Link as={Link} to="/">
                    Home
                  </Nav.Link>
                  <Nav.Link as={Link} to="/about">
                    About us
                  </Nav.Link>
                  <Nav.Link as={Link} to="/contacts">
                    Contacts
                  </Nav.Link>
                  <Nav.Link as={Link} to="/blog">
                    Blog
                  </Nav.Link>
                </Nav>
                <Form inline className="d-flex flex-row gap-1">
                  <FormControl
                    type="text"
                    placeholder="Search"
                    className="mr-sm-2"
                  />
                  <Button variant="light"> Search</Button>
                </Form>
              </Navbar.Collapse>
            </Container>
          </Navbar>
          <div className="mt-5">
            <Routes>
              <Route path="/about" element={<About />} />
              <Route path="/" element={<Home />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </div>
        </Router>
      </div>
    );
  }
}
