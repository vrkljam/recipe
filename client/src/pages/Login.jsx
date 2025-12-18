import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/esm/Container";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [_, setCookies] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const resp = await axios.post(
        `${process.env.REACT_APP_API_NAME}/auth/login`,
        {
          username,
          password,
        }
      );

      if (!resp.data.token) {
        toast.error("Login failed!", { autoClose: 1500 });
        return;
      }
      setCookies("access_token", resp.data.token);

      window.localStorage.setItem("UserID", resp.data.userID);
      window.localStorage.setItem("username", resp.data.username);

      navigate("/home");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h1 className="text-center p-5">Login Form</h1>
      <Container className="d-flex justify-content-center align-items-center">
        <Form className="w-50 rounded p-4 p-sm-3" onSubmit={onSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Container>
    </>
  );
}

export default Login;
