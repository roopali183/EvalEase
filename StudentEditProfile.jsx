import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { updateUser } from '../../utils/api';
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useUserData } from '../../utils/Cookies';

const StudentEditProfile = () => {
    const { user: initialUser, updateUserData } = useUserData();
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

    const validateForm = () => {
        const errors = {};
        if (!user.firstName) errors.firstName = 'First name is required';
        if (!user.email) errors.email = 'Email is required';
        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        setErrors({});
        try {
            const response = await updateUser(user._id, user);
            if (response.ok) {
                alert('Profile updated successfully');
                Cookies.set('userData', JSON.stringify(user));

                updateUserData(user); // Update user data in the context
                if (user.roles.includes('admin')) {
                    navigate('/admin'); // Redirect to admin layout
                } else if (user.roles.includes('user')) {
                    navigate('/user'); // Redirect to user layout
                }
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

                {signupErrors.server && (
                    <div className="alert alert-danger">
                        {signupErrors.server}
                    </div>
                )}

                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="firstName" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="text"
                                    name="firstName"
                                    value={signupData.firstName}
                                    onChange={handleChange}
                                    minLength="3"
                                    isInvalid={!!signupErrors.firstName}
                                    placeholder="First Name"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.firstName}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="lastName" className='pb-4'>
                                <Form.Control
                                    className="large-input"
                                    type="text"
                                    name="lastName"
                                    value={signupData.lastName}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.lastName}
                                    placeholder="Last Name"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.lastName}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={6}>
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
                            <Form.Group controlId="course" className="pb-4">
                                <Form.Control
                                    className="large-input text-center right-align-options"
                                    as="select"
                                    name="course"
                                    value={signupData.course}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.course}
                                >
                                    <option value="">Select Course</option>
                                    {courses.map((course) => (
                                        <option key={course._id} value={course._id}>
                                            {course.name}
                                        </option>
                                    ))}
                                </Form.Control>
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.course}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group controlId="college" className="pb-4">
                        <Form.Control
                            className="large-input text-center right-align-options"
                            as="select"
                            name="college"
                            value={signupData.college}
                            onChange={handleChange}
                            isInvalid={!!signupErrors.college}
                        >
                            <option value="">Select College</option>
                            {colleges.map((college) => (
                                <option key={college._id} value={college._id}>
                                    {college.name}
                                </option>
                            ))}
                        </Form.Control>
                        <Form.Control.Feedback type="invalid">
                            {signupErrors.college}
                        </Form.Control.Feedback>
                    </Form.Group>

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
                            <Form.Group controlId="dateOfBirth" className="pb-4">
                                <Row>
                                    <Col xs={4} className="d-flex align-items-center">
                                        <Form.Label>Birth Date</Form.Label>
                                    </Col>
                                    <Col xs={8}>
                                        <Form.Control
                                            type="date"
                                            name="dateOfBirth"
                                            value={signupData.dateOfBirth}
                                            onChange={handleChange}
                                            isInvalid={!!signupErrors.dateOfBirth}
                                            className="large-input"
                                            placeholder='Date of Birth'
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {signupErrors.dateOfBirth}
                                        </Form.Control.Feedback>
                                    </Col>
                                </Row>
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="gender" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    as="select"
                                    name="gender"
                                    value={signupData.gender}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.gender}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </Form.Control>
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.gender}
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
};

export default StudentEditProfile;
