import React, { useEffect, useState } from 'react';
import { approveStudent, getAllCourses, getStudentsByCollegeId, rejectStudent } from '../../utils/api';
import { Col, Container, Row, Form, Button } from 'react-bootstrap';
import { useCollegeData } from '../../utils/Cookies';

const StudentsList = () => {
    const { college: data } = useCollegeData();

    const [students, setStudents] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [courseQuery, setCourseQuery] = useState('');
    const [rollNumberQuery, setRollNumberQuery] = useState('');
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetchStudents();
        fetchCourses();
    }, [data]);

    const fetchStudents = async () => {
        try {
            const response = await getStudentsByCollegeId(data._id);
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    // Add checks to ensure required properties are present
                    const processedData = data.map(student => ({
                        ...student,
                        firstName: student.firstName || '',
                        rollNo: student.rollNo || '',
                        course: student.course || '',
                        gender: student.gender || ''
                    }));
                    setStudents(processedData);
                    console.log("Fetched students:", processedData); // Log the fetched students
                } else {
                    console.error('Expected an array but got:', data);
                    setStudents([]);
                }
            } else {
                console.error('Failed to fetch students');
            }
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };


    const fetchCourses = async () => {
        try {
            const response = await getAllCourses();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    setCourses(data);
                    console.log("Fetched courses:", data); // Log the fetched courses
                } else {
                    console.error('Expected an array but got:', data);
                    setCourses([]);
                }
            } else {
                console.error('Failed to fetch courses');
            }
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleCourseSearchChange = (e) => {
        setCourseQuery(e.target.value);
    };

    const handleRollNumberSearchChange = (e) => {
        setRollNumberQuery(e.target.value);
    };

    const handleApprove = async (student) => {
        try {
            const response = await approveStudent(student._id);
            if (response.ok) {
                alert("Student Approved");
                fetchStudents();
            } else {
                console.error('Failed to approve student');
            }
        } catch (error) {
            console.error('Error approving student:', error);
        }
    };

    const handleReject = async (student) => {
        try {
            const response = await rejectStudent(student._id);
            if (response.ok) {
                alert("Student Rejected");
                fetchStudents();
            } else {
                console.error('Failed to reject student');
            }
        } catch (error) {
            console.error('Error rejecting student:', error);
        }
    };

    const getCourseName = (courseId) => {
        const course = courses.find(course => course._id === courseId);
        return course ? course.name : 'Unknown Course';
    };

    // Enhanced filter logic with logging
    const filteredStudents = students.filter((student) => {
        const courseName = getCourseName(student.course);

        // Ensure all values are defined and use default empty strings if needed
        const name = student.firstName?.toLowerCase() || '';
        const rollNumber = student.rollNo?.toLowerCase() || '';
        const course = courseName.toLowerCase() || '';

        const isNameMatch = name.includes(searchQuery.toLowerCase());
        const isRollNumberMatch = rollNumber.includes(rollNumberQuery.toLowerCase());
        const isCourseMatch = course.includes(courseQuery.toLowerCase());

        console.log(`Filtering student ${student._id}: NameMatch=${isNameMatch}, RollNumberMatch=${isRollNumberMatch}, CourseMatch=${isCourseMatch}, Name=${name}, RollNumber=${rollNumber}, Course=${course}`);

        return isNameMatch && isRollNumberMatch && isCourseMatch;
    });

    console.log("Filtered students:", filteredStudents); // Log the filtered students

    return (
        <div>
            <Container className='container-1'>
                <div className="list-container-1 scrollable-list">
                    <Row>
                        <Col xs={12} sm={8}>
                            <h2 className="mb-4">Students</h2>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12} sm={4}>
                            <Form.Group controlId="search">
                                <Form.Control
                                    type="text"
                                    placeholder="Search by Name"
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={4}>
                            <Form.Group controlId="courseSearch">
                                <Form.Control
                                    as="select"
                                    placeholder="Search by Course"
                                    value={courseQuery}
                                    onChange={handleCourseSearchChange}
                                >
                                    <option value="">Select Course</option>
                                    {courses.map((course) => (
                                        <option key={course._id} value={course._id}>
                                            {course.name}
                                        </option>
                                    ))}
                                </Form.Control>
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={4}>
                            <Form.Group controlId="rollNumberSearch">
                                <Form.Control
                                    type="text"
                                    placeholder="Search by Roll Number"
                                    value={rollNumberQuery}
                                    onChange={handleRollNumberSearchChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className='pt-4'></div>

                    <Row className="table-header pb-2 pt-2 GuestHeader">
                        <Col xs={12} sm={1} className="text-center">
                            Sl. No.
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Name
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Roll Number
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Course
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Gender
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Actions
                        </Col>
                    </Row>

                    {filteredStudents.length === 0 && (
                        <Row className="no-results">
                            <Col xs={12} className="text-center">
                                No students found
                            </Col>
                        </Row>
                    )}

                    {filteredStudents.map((student, index) => (
                        <Row key={student._id} className="table-row" onMouseEnter={(e) => e.currentTarget.classList.add('hovered')} onMouseLeave={(e) => e.currentTarget.classList.remove('hovered')}>
                            <Col xs={12} sm={1} className="text-center">
                                {index + 1}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {student.firstName} {student.lastName}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {student.rollNo}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {getCourseName(student.course)}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {student.gender}
                            </Col>
                            <Col xs={6} sm={2} className="text-center">
                                {
                                    !student.approved &&
                                    (<Button variant="success" type="button" className="mt-2 signup-button" onClick={() => handleApprove(student)}>
                                        Approve
                                    </Button>)
                                }

                                {
                                    student.approved &&
                                    (
                                        <Button variant="danger" type="button" className="mt-2 signup-button" onClick={() => handleReject(student)}>
                                            Reject
                                        </Button>
                                    )
                                }
                            </Col>
                        </Row>
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default StudentsList;
