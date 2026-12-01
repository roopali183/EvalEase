import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { updateCollegeById, updateUser } from '../../utils/api';
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCollegeData, useUserData } from '../../utils/Cookies';

const EditCollegeProfile = () => {
    const { college: initialUser, updateUserData } = useCollegeData();
    const [user, setUser] = useState(initialUser);
    const [errors, setErrors] = useState({});
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (initialUser) {
            setUser(initialUser);
        }
    }, [initialUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    // const validateForm = () => {
    //     const errors = {};
    //     if (!user.firstName) errors.firstName = 'First name is required';
    //     if (!user.email) errors.email = 'Email is required';
    //     return errors;
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // const formErrors = validateForm();
        // if (Object.keys(formErrors).length > 0) {
        //     setErrors(formErrors);
        //     return;
        // }

        setErrors({});
        try {
            const response = await updateCollegeById(user._id, user);
            if (response.ok) {
                alert('Profile updated successfully');
                Cookies.set('collegeData', JSON.stringify(user));

                navigate('/college'); // Redirect to user layout

            } else {
                const errorData = await response.json();
                setErrors({ server: errorData.message });
            }
        } catch (err) {
            setErrors({ server: `An error occurred. Please try again. ${err.message}` });
        }
    };

    return (
        <Container className="container-2">
            <div className="form form-2">
                <h2 className="text-center mb-4">Edit Profile</h2>
                {showSuccessAlert && (
                    <Alert variant="success" onClose={() => setShowSuccessAlert(false)} dismissible>
                        Sign-up successful!
                    </Alert>
                )}

                {errors.server && (
                    <div className="alert alert-danger">
                        {errors.server}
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
                                    value={user.name}
                                    onChange={handleChange}
                                    minLength="3"
                                    isInvalid={!!errors.name}
                                    placeholder="College Name"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.name}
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
                                    value={user.email}
                                    onChange={handleChange}
                                    isInvalid={!!errors.email}
                                    placeholder="Email"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.email}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col xs={6}>
                            <Form.Group controlId="code" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="text"
                                    name="code"
                                    value={user.code}
                                    onChange={handleChange}
                                    isInvalid={!!errors.code}
                                    placeholder="Colege Code"
                                />
                                <Form.Control.Feedback type="code">
                                    {errors.code}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Form.Group controlId="address" className="pb-4">
                        <Form.Control
                            className="large-input"
                            type="text"
                            name="address"
                            value={user.address}
                            onChange={handleChange}
                            isInvalid={!!errors.address}
                            placeholder="Address"
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.address}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Button variant="primary" type="submit" className="mt-2 signup-button">
                        Update
                    </Button>
                </Form>
            </div>
        </Container>
    );
};

export default EditCollegeProfile;
