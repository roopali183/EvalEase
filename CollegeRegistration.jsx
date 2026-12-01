import React, { useState } from 'react';
import { Form, Button, Col, Container, Row, Alert } from 'react-bootstrap';
import { collegeRegister } from '../../utils/api';

const CollegeRegistration = () => {
    const [signupData, setSignupData] = useState({
        name: '',
        email: '',
        code: '',
        address: '',
        password: '',
        confirmPassword: ''
    })

    const [signupErrors, setSignupErrors] = useState({});
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [showErrorAlert, setShowErrorAlert] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSignupData({ ...signupData, [name]: value });
    };


    const validateSignup = () => {
        const errors = {};
        if (!signupData.name) errors.name = 'First name is required';
        if (!signupData.email) errors.email = 'Email is required';
        if (!signupData.password) {
            errors.password = 'Password is required';
        } else {
            // Regular expression for password validation
            const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;

            // Validate password length, uppercase letter, and special character
            if (!passwordRegex.test(signupData.password)) {
                errors.password = 'Password must be at least 8 characters long, include at least one uppercase letter, and one special character.';
            }
        }
        if (!signupData.confirmPassword) errors.confirmPassword = 'Enter Confirm Password';

        if (signupData.password !== signupData.confirmPassword) {
            errors.confirmPassword = 'Entered password and confirm password do not match';
        }
        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = validateSignup();

        if (Object.keys(errors).length > 0) {
            setSignupErrors(errors);
            return;
        }

        setSignupErrors({});
        try {

            const response = await collegeRegister(signupData);
            if (response.ok) {
                setShowSuccessAlert(true);
                setSignupData({
                    name: '',
                    email: '',
                    code: '',
                    address: '',
                    password: ''
                });
            } else {
                setShowErrorAlert(true);
                const errorData = await response.json();
                setSignupErrors({ server: errorData.message });
            }
        } catch (err) {
            setShowErrorAlert(true);
            setSignupErrors({ server: `An error occurred. Please try again. ${err.message}` });
        }
    };

    return (
        <Container className="container-2">
            <div className="form form-2">
                <h2 className="text-center mb-4">College Sign Up</h2>
                {showSuccessAlert && (
                    <Alert variant="success" onClose={() => setShowSuccessAlert(false)} dismissible>
                        Sign-up successful!
                    </Alert>
                )}

                {signupErrors.server && (
                    <div className="alert alert-danger">
                        {signupErrors.server}
                    </div>
                )}

                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col xs={12} sm={12}>
                            <Form.Group controlId="name" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="text"
                                    name="name"
                                    value={signupData.name}
                                    onChange={handleChange}
                                    minLength="3"
                                    isInvalid={!!signupErrors.name}
                                    placeholder="College Name"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.name}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="email" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="email"
                                    name='email'
                                    value={signupData.email}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.email}
                                    placeholder="Email"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.email}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col xs={6}>
                            <Form.Group controlId="code" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="text"
                                    name="code"
                                    value={signupData.code}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.code}
                                    placeholder="College Code"
                                />
                                <Form.Control.Feedback type="code">
                                    {signupErrors.code}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Form.Group controlId="address" className="pb-4">
                        <Form.Control
                            className="large-input"
                            type="text"
                            name="address"
                            value={signupData.address}
                            onChange={handleChange}
                            isInvalid={!!signupErrors.address}
                            placeholder="Address"
                        />
                        <Form.Control.Feedback type="invalid">
                            {signupErrors.address}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Row>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="password" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="password"
                                    name="password"
                                    value={signupData.password}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.password}
                                    placeholder="Password"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.password}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="confirmPassword" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="password"
                                    name="confirmPassword"
                                    value={signupData.confirmPassword}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.confirmPassword}
                                    placeholder="Confirm Password"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.confirmPassword}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Button variant="primary" type="submit" className="mt-2 signup-button">
                        Sign Up
                    </Button>
                </Form>
            </div>
        </Container>
    );
}

export default CollegeRegistration
