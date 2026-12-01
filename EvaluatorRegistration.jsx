import React, { useEffect, useState } from 'react';
import { Form, Button, Col, Container, Row, Alert } from 'react-bootstrap';
import { evaluatorRegister, getAllSubjects } from '../../utils/api';

const EvaluatorRegistration = () => {
    const [signupData, setSignupData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        gender: '',
        address: '',
        dateOfBirth: '',
        subject: '',
        password: '',
        confirmPassword: ''
    })

    const [subjects, setSubjects] = useState([])

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getAllSubjects();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    const sortedCategories = data.sort((a, b) => a.name.localeCompare(b.name));
                    setSubjects(sortedCategories);
                } else {
                    console.error('Expected an array but got:', data);
                    setSubjects([]); // Set categories to empty array if response is not an array
                }
            } else {
                console.error('Failed to fetch categories');
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const [signupErrors, setSignupErrors] = useState({});
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [showErrorAlert, setShowErrorAlert] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSignupData({ ...signupData, [name]: value });
    };


    const validateSignup = () => {
        const errors = {};
        if (!signupData.firstName) errors.firstName = 'First name is required';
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

            const response = await evaluatorRegister(signupData);
            if (response.ok) {
                setShowSuccessAlert(true);
                setSignupData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    gender: '',
                    address: '',
                    subject: '',
                    dateOfBirth: '',
                    password: '',
                    confirmPassword: ''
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
                <h2 className="text-center mb-4">Evaluator Sign Up</h2>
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
                            <Form.Group controlId="subject" className="pb-4">
                                <Form.Control
                                    className="large-input text-center right-align-options"
                                    as="select"
                                    name="subject"
                                    value={signupData.subject}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.subject}
                                >
                                    <option value="">Select Subject</option>
                                    {subjects.map((subject) => (
                                        <option key={subject._id} value={subject._id}>
                                            {subject.name}
                                        </option>
                                    ))}
                                </Form.Control>
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.collegeName}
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

export default EvaluatorRegistration




/*import React, { useEffect, useState } from 'react';
import { Form, Button, Col, Container, Row, Alert } from 'react-bootstrap';
import { evaluatorRegister, getAllSubjects } from '../../utils/api';

const EvaluatorRegistration = () => {
    const [signupData, setSignupData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobileNumber: '',
        gender: '',
        address: '',
        dateOfBirth: '',
        subject: '',
        password: '',
        confirmPassword: ''
    });

    const [subjects, setSubjects] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getAllSubjects();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    const sortedCategories = data.sort((a, b) => a.name.localeCompare(b.name));
                    setSubjects(sortedCategories);
                } else {
                    console.error('Expected an array but got:', data);
                    setSubjects([]);
                }
            } else {
                console.error('Failed to fetch categories');
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const [signupErrors, setSignupErrors] = useState({});
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [showErrorAlert, setShowErrorAlert] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSignupData({ ...signupData, [name]: value });
    };

    const validateSignup = () => {
        const errors = {};
        const today = new Date();
        const dob = new Date(signupData.dateOfBirth);

        if (!signupData.firstName) errors.firstName = 'First name is required';
        if (!signupData.email) errors.email = 'Email is required';

        if (!signupData.mobileNumber) {
            errors.mobileNumber = 'Mobile number is required';
        } else if (!/^\d{10}$/.test(signupData.mobileNumber)) {
            errors.mobileNumber = 'Mobile number must contain exactly 10 digits';
        }

        if (!signupData.dateOfBirth) {
            errors.dateOfBirth = 'Date of birth is required';
        } else {
            const ageDiff = today.getFullYear() - dob.getFullYear();
            const monthDiff = today.getMonth() - dob.getMonth();
            const dayDiff = today.getDate() - dob.getDate();
            const isUnder18 = ageDiff < 18 || (ageDiff === 18 && (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)));
            const isFutureOrToday = dob >= today;

            if (isFutureOrToday) {
                errors.dateOfBirth = 'Date of birth cannot be today or in the future';
            } else if (isUnder18) {
                errors.dateOfBirth = 'Evaluator must be at least 18 years old';
            }
        }

        if (!signupData.password) {
            errors.password = 'Password is required';
        } else {
            const passwordRegex = /^(?=.[A-Z])(?=.[!@#$%^&*]).{8,}$/;
            if (!passwordRegex.test(signupData.password)) {
                errors.password = 'Password must be at least 8 characters long, include one uppercase letter, and one special character.';
            }
        }

        if (!signupData.confirmPassword) errors.confirmPassword = 'Enter Confirm Password';
        if (signupData.password !== signupData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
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
            const response = await evaluatorRegister(signupData);
            if (response.ok) {
                setShowSuccessAlert(true);
                setSignupData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    mobileNumber: '',
                    gender: '',
                    address: '',
                    dateOfBirth: '',
                    subject: '',
                    password: '',
                    confirmPassword: ''
                });
            } else {
                setShowErrorAlert(true);
                const errorData = await response.json();
                setSignupErrors({ server: errorData.message });
            }
        } catch (err) {
            setShowErrorAlert(true);
            setSignupErrors({ server:`An error occurred. Please try again. ${err.message}` });
        }
    };

    return (
        <Container className="container-2">
            <div className="form form-2">
                <h2 className="text-center mb-4">Evaluator Sign Up</h2>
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
                                    placeholder="Last Name"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="email" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="email"
                                    name="email"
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
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="mobileNumber" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    type="text"
                                    name="mobileNumber"
                                    value={signupData.mobileNumber}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.mobileNumber}
                                    placeholder="Mobile Number"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.mobileNumber}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col xs={12} sm={6}>
                            <Form.Group controlId="subject" className="pb-4">
                                <Form.Control
                                    className="large-input"
                                    as="select"
                                    name="subject"
                                    value={signupData.subject}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.subject}
                                >
                                    <option value="">Select Subject</option>
                                    {subjects.map((subject) => (
                                        <option key={subject._id} value={subject._id}>
                                            {subject.name}
                                        </option>
                                    ))}
                                </Form.Control>
                                <Form.Control.Feedback type="invalid">
                                    {signupErrors.subject}
                                </Form.Control.Feedback>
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
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {signupErrors.dateOfBirth}
                                        </Form.Control.Feedback>
                                    </Col>
                                </Row>
                            </Form.Group>
                        </Col>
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
                    </Row>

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

                    <Button variant="primary" type="submit" className="mt-2 signup-button">
                        Sign Up
                    </Button>
                </Form>
            </div>
        </Container>
    );
};

export default EvaluatorRegistration; */

