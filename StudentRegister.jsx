/*import React, { useEffect, useState } from 'react';
import { Form, Button, Col, Container, Row, Alert } from 'react-bootstrap';
import { getAllCourses, getColleges, studentRegister } from '../../utils/api';

const StudentRegister = () => {
    const [signupData, setSignupData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        gender: '',
        address: '',
        dateOfBirth: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        course: '',
        college: ''
    });

    const [signupErrors, setSignupErrors] = useState({});
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [showErrorAlert, setShowErrorAlert] = useState(false);
    const [courses, setCourse] = useState([]);
    const [colleges, setColleges] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSignupData({ ...signupData, [name]: value });
    };

    const validateSignup = () => {
        const errors = {};

        if (!signupData.firstName) errors.firstName = 'First name is required';
        if (!signupData.email) errors.email = 'Email is required';
        if (!signupData.course) errors.course = 'Course is required';
        if (!signupData.college) errors.college = 'College is required';
        if (!signupData.gender) errors.gender = 'Gender is required';
        if (!signupData.address) errors.address = 'Address is required';

        const mobileRegex = /^[0-9]{10}$/;
        if (!signupData.mobile) {
            errors.mobile = 'Mobile number is required';
        } else if (!mobileRegex.test(signupData.mobile)) {
            errors.mobile = 'Mobile number must be 10 digits';
        }

        if (!signupData.dateOfBirth) {
            errors.dateOfBirth = 'Date of birth is required';
        } else {
            const dob = new Date(signupData.dateOfBirth);
            const today = new Date();
            const ageDiff = today.getFullYear() - dob.getFullYear();
            const monthDiff = today.getMonth() - dob.getMonth();
            const dayDiff = today.getDate() - dob.getDate();

            const isUnder18 = (
                ageDiff < 18 ||
                (ageDiff === 18 && (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)))
            );

            if (isUnder18 || dob > today) {
                errors.dateOfBirth = 'You must be at least 18 years old';
            }
        }

        const passwordRegex = /^(?=.[A-Z])(?=.[!@#$%^&*]).{8,}$/;
        if (!signupData.password) {
            errors.password = 'Password is required';
        } else if (!passwordRegex.test(signupData.password)) {
            errors.password = 'Password must be at least 8 characters, include an uppercase letter and a special character.';
        }

        if (!signupData.confirmPassword) {
            errors.confirmPassword = 'Confirm password is required';
        } else if (signupData.password !== signupData.confirmPassword) {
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
            const response = await studentRegister(signupData);
            if (response.ok) {
                setShowSuccessAlert(true);
                setSignupData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    gender: '',
                    address: '',
                    dateOfBirth: '',
                    mobile: '',
                    password: '',
                    confirmPassword: '',
                    course: '',
                    college: ''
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

    useEffect(() => {
        fetchCategories();
        fetchColleges();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getAllCourses();
            if (response.ok) {
                const data = await response.json();
                const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
                setCourse(sorted);
            }
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const fetchColleges = async () => {
        try {
            const response = await getColleges();
            if (response.ok) {
                const data = await response.json();
                const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
                setColleges(sorted);
            }
        } catch (error) {
            console.error('Error fetching colleges:', error);
        }
    };

    return (
        <Container className="container-2">
            <div className="form form-2">
                <h2 className="text-center mb-4">Student Sign Up</h2>
                {showSuccessAlert && (
                    <Alert variant="success" onClose={() => setShowSuccessAlert(false)} dismissible>
                        Sign-up successful!
                    </Alert>
                )}
                {signupErrors.server && (
                    <Alert variant="danger" onClose={() => setShowErrorAlert(false)} dismissible>
                        {signupErrors.server}
                    </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    type="text"
                                    name="firstName"
                                    placeholder="First Name"
                                    value={signupData.firstName}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.firstName}
                                />
                                <Form.Control.Feedback type="invalid">{signupErrors.firstName}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    type="text"
                                    name="lastName"
                                    placeholder="Last Name"
                                    value={signupData.lastName}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={signupData.email}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.email}
                                />
                                <Form.Control.Feedback type="invalid">{signupErrors.email}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    type="text"
                                    name="mobile"
                                    placeholder="Mobile Number"
                                    value={signupData.mobile}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.mobile}
                                />
                                <Form.Control.Feedback type="invalid">{signupErrors.mobile}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    as="select"
                                    name="course"
                                    value={signupData.course}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.course}
                                >
                                    <option value="">Select Course</option>
                                    {courses.map((c) => (
                                        <option key={c._id} value={c._id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </Form.Control>
                                <Form.Control.Feedback type="invalid">{signupErrors.course}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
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
                                <Form.Control.Feedback type="invalid">{signupErrors.college}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="pb-4">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="address"
                            placeholder="Enter your full address"
                            value={signupData.address}
                            onChange={handleChange}
                            isInvalid={!!signupErrors.address}
                        />
                        <Form.Control.Feedback type="invalid">{signupErrors.address}</Form.Control.Feedback>
                    </Form.Group>

                    <Row>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Label>Date of Birth</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="dateOfBirth"
                                    value={signupData.dateOfBirth}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.dateOfBirth}
                                />
                                <Form.Control.Feedback type="invalid">{signupErrors.dateOfBirth}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Label>Gender</Form.Label>
                                <div>
                                    <Form.Check
                                        inline
                                        type="radio"
                                        label="Male"
                                        name="gender"
                                        value="Male"
                                        checked={signupData.gender === 'Male'}
                                        onChange={handleChange}
                                        isInvalid={!!signupErrors.gender}
                                    />
                                    <Form.Check
                                        inline
                                        type="radio"
                                        label="Female"
                                        name="gender"
                                        value="Female"
                                        checked={signupData.gender === 'Female'}
                                        onChange={handleChange}
                                        isInvalid={!!signupErrors.gender}
                                    />
                                    <Form.Check
                                        inline
                                        type="radio"
                                        label="Other"
                                        name="gender"
                                        value="Other"
                                        checked={signupData.gender === 'Other'}
                                        onChange={handleChange}
                                        isInvalid={!!signupErrors.gender}
                                    />
                                </div>
                                <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>
                                    {signupErrors.gender}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={signupData.password}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.password}
                                />
                                <Form.Control.Feedback type="invalid">{signupErrors.password}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="pb-4">
                                <Form.Control
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm Password"
                                    value={signupData.confirmPassword}
                                    onChange={handleChange}
                                    isInvalid={!!signupErrors.confirmPassword}
                                />
                                <Form.Control.Feedback type="invalid">{signupErrors.confirmPassword}</Form.Control.Feedback>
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

export default StudentRegister;*/

import React, { useEffect, useState } from 'react';
import { Form, Button, Col, Container, Row, Alert } from 'react-bootstrap';
import { getAllCourses, getColleges, studentRegister } from '../../utils/api';

const StudentRegister = () => {
  const [signupData, setSignupData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    gender: '',
    address: '',
    dateOfBirth: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    course: '',
    college: ''
  });

  const [signupErrors, setSignupErrors] = useState({});
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState('');
  const [courses, setCourse] = useState([]);
  const [colleges, setColleges] = useState([]);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupData({ ...signupData, [name]: value });
  };

  /* ================= VALIDATION ================= */
  const validateSignup = () => {
    const errors = {};
    const mobileRegex = /^[0-9]{10}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;

    if (!signupData.firstName) errors.firstName = 'First name is required';
    if (!signupData.email) errors.email = 'Email is required';
    if (!signupData.course) errors.course = 'Course is required';
    if (!signupData.college) errors.college = 'College is required';
    if (!signupData.gender) errors.gender = 'Gender is required';
    if (!signupData.address) errors.address = 'Address is required';

    if (!signupData.mobile) {
      errors.mobile = 'Mobile number is required';
    } else if (!mobileRegex.test(signupData.mobile)) {
      errors.mobile = 'Mobile number must be 10 digits';
    }

    if (!signupData.dateOfBirth) {
      errors.dateOfBirth = 'Date of birth is required';
    } else {
      const dob = new Date(signupData.dateOfBirth);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const m = today.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
      if (age < 18) errors.dateOfBirth = 'You must be at least 18 years old';
    }

    if (!signupData.password) {
      errors.password = 'Password is required';
    } else if (!passwordRegex.test(signupData.password)) {
      errors.password =
        'Password must be 8 characters, include 1 uppercase & 1 special character';
    }

    if (!signupData.confirmPassword) {
      errors.confirmPassword = 'Confirm password is required';
    } else if (signupData.password !== signupData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    return errors;
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateSignup();

    if (Object.keys(errors).length > 0) {
      setSignupErrors(errors);
      return;
    }

    setSignupErrors({});
    setShowErrorAlert('');

    try {
      // backend confirmPassword
      const payload = { ...signupData };
      delete payload.confirmPassword;

      const response = await studentRegister(payload);

      if (response.ok) {
        setShowSuccessAlert(true);
        setSignupData({
          firstName: '',
          lastName: '',
          email: '',
          gender: '',
          address: '',
          dateOfBirth: '',
          mobile: '',
          password: '',
          confirmPassword: '',
          course: '',
          college: ''
        });
      } else {
        const errorData = await response.json();
        setShowErrorAlert(errorData.message || 'Registration failed');
      }
    } catch (err) {
      setShowErrorAlert('Server error. Please try again.');
    }
  };

  /* ================= FETCH DATA ================= */
  const fetchCourses = async () => {
    try {
      const res = await getAllCourses();
      if (res.ok) {
        const data = await res.json();
        setCourse(data.sort((a, b) => a.name.localeCompare(b.name)));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchColleges = async () => {
    try {
      const res = await getColleges();
      if (res.ok) {
        const data = await res.json();
        setColleges(data.sort((a, b) => a.name.localeCompare(b.name)));
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchColleges();
  }, []); // Empty dependency array

  /* ================= UI ================= */
  return (
    <Container className="container-2">
      <div className="form form-2">
        <h2 className="text-center mb-4">Student Sign Up</h2>

        {showSuccessAlert && (
          <Alert variant="success" dismissible onClose={() => setShowSuccessAlert(false)}>
            Sign-up successful!
          </Alert>
        )}

        {showErrorAlert && (
          <Alert variant="danger" dismissible onClose={() => setShowErrorAlert('')}>
            {showErrorAlert}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col sm={6}>
              <Form.Control
                name="firstName"
                placeholder="First Name"
                value={signupData.firstName}
                onChange={handleChange}
                isInvalid={!!signupErrors.firstName}
              />
              <Form.Control.Feedback type="invalid">
                {signupErrors.firstName}
              </Form.Control.Feedback>
            </Col>

            <Col sm={6}>
              <Form.Control
                name="lastName"
                placeholder="Last Name"
                value={signupData.lastName}
                onChange={handleChange}
              />
            </Col>
          </Row>

          <Row>
            <Col sm={6}>
              <Form.Control
                type="email"
                name="email"
                placeholder="Email"
                value={signupData.email}
                onChange={handleChange}
                isInvalid={!!signupErrors.email}
              />
              <Form.Control.Feedback type="invalid">
                {signupErrors.email}
              </Form.Control.Feedback>
            </Col>

            <Col sm={6}>
              <Form.Control
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={signupData.mobile}
                onChange={handleChange}
                isInvalid={!!signupErrors.mobile}
              />
              <Form.Control.Feedback type="invalid">
                {signupErrors.mobile}
              </Form.Control.Feedback>
            </Col>
          </Row>

          <Row>
            <Col sm={6}>
              <Form.Control
                as="select"
                name="course"
                value={signupData.course}
                onChange={handleChange}
                isInvalid={!!signupErrors.course}
              >
                <option value="">Select Course</option>
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </Form.Control>
              <Form.Control.Feedback type="invalid">
                {signupErrors.course}
              </Form.Control.Feedback>
            </Col>

            <Col sm={6}>
              <Form.Control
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
            </Col>
          </Row>

          <Form.Group className="pb-4">
            <Form.Label>Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="address"
              placeholder="Enter your full address"
              value={signupData.address}
              onChange={handleChange}
              isInvalid={!!signupErrors.address}
            />
            <Form.Control.Feedback type="invalid">
              {signupErrors.address}
            </Form.Control.Feedback>
          </Form.Group>

          <Row>
            <Col sm={6}>
              <Form.Group className="pb-4">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dateOfBirth"
                  value={signupData.dateOfBirth}
                  onChange={handleChange}
                  isInvalid={!!signupErrors.dateOfBirth}
                />
                <Form.Control.Feedback type="invalid">
                  {signupErrors.dateOfBirth}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col sm={6}>
              <Form.Group className="pb-4">
                <Form.Label>Gender</Form.Label>
                <div>
                  {['Male', 'Female', 'Other'].map((g) => (
                    <Form.Check
                      inline
                      key={g}
                      label={g}
                      name="gender"
                      type="radio"
                      value={g}
                      checked={signupData.gender === g}
                      onChange={handleChange}
                      isInvalid={!!signupErrors.gender}
                      feedback={signupErrors.gender}
                    />
                  ))}
                </div>
                <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>
                  {signupErrors.gender}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col sm={6}>
              <Form.Group className="pb-4">
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={signupData.password}
                  onChange={handleChange}
                  isInvalid={!!signupErrors.password}
                />
                <Form.Control.Feedback type="invalid">
                  {signupErrors.password}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col sm={6}>
              <Form.Group className="pb-4">
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={signupData.confirmPassword}
                  onChange={handleChange}
                  isInvalid={!!signupErrors.confirmPassword}
                />
                <Form.Control.Feedback type="invalid">
                  {signupErrors.confirmPassword}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Button type="submit" className="mt-4 signup-button">
            Sign Up
          </Button>
        </Form>
      </div>
    </Container>
  );
};

export default StudentRegister;
