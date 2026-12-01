import React, { useEffect, useState } from 'react';
import { getAllCourses, getAllSubjects, getColleges, getMarks, getMarksByCollege } from '../../utils/api';
import { Col, Container, Row, Form } from 'react-bootstrap';
import { useCollegeData } from '../../utils/Cookies';

const Marks = () => {
    const { college: collegeData } = useCollegeData();

    const [marks, setMarks] = useState([]);
    const [filteredMarks, setFilteredMarks] = useState([]);
    const [colleges, setColleges] = useState([]);
    const [courses, setCourses] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [selectedCollege, setSelectedCollege] = useState('');

    useEffect(() => {
        fetchMarksByCollege();
        fetchColleges();
        fetchCourses();
        fetchSubjects();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [marks, selectedCourse, selectedSubject, selectedCollege]);

    const fetchMarksByCollege = async () => {
        try {
            const response = await getMarksByCollege(collegeData._id);
            if (response.ok) {
                const marksData = await response.json();
                setMarks(marksData);
            } else {
                console.error('Failed to fetch marks');
            }
        } catch (error) {
            console.error('Error fetching marks:', error);
        }
    };

    const fetchColleges = async () => {
        try {
            const response = await getColleges();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    setColleges(data);
                } else {
                    console.error('Expected an array but got:', data);
                    setColleges([]);
                }
            } else {
                console.error('Failed to fetch colleges');
            }
        } catch (error) {
            console.error('Error fetching colleges:', error);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await getAllCourses();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    setCourses(data);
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

    const fetchSubjects = async () => {
        try {
            const response = await getAllSubjects();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    setSubjects(data);
                } else {
                    console.error('Expected an array but got:', data);
                    setSubjects([]);
                }
            } else {
                console.error('Failed to fetch subjects');
            }
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    };

    const handleCourseChange = (e) => {
        setSelectedCourse(e.target.value);
    };

    const handleSubjectChange = (e) => {
        setSelectedSubject(e.target.value);
    };

    const handleCollegeChange = (e) => {
        setSelectedCollege(e.target.value);
    };

    const applyFilters = () => {
        let filtered = marks;

        if (selectedCourse) {
            filtered = filtered.filter(mark => mark.courseName === selectedCourse);
        }
        if (selectedSubject) {
            filtered = filtered.filter(mark => mark.subjectName === selectedSubject);
        }
        if (selectedCollege) {
            filtered = filtered.filter(mark => mark.college === selectedCollege);
        }

        setFilteredMarks(filtered);
    };

    const getUniqueOptions = (arr, key) => {
        return [...new Set(arr.map(item => item[key]))].sort();
    };

    return (
        <div>
            <Container className='container-1'>
                <div className='list-container-1 scrollable-list'>
                    <Row className="mb-4">
                        <Col>
                            <h2>Marks Details</h2>
                        </Col>
                        <Row className="mb-4">
                            <Col>
                                <Form.Group controlId="courseFilter">
                                    <Form.Control as="select" value={selectedCourse} onChange={handleCourseChange}>
                                        <option value="">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course._id} value={course.name}>{course.name}</option>
                                        ))}
                                    </Form.Control>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group controlId="subjectFilter">
                                    <Form.Control as="select" value={selectedSubject} onChange={handleSubjectChange}>
                                        <option value="">Select Subject</option>
                                        {subjects.map(subject => (
                                            <option key={subject._id} value={subject.name}>{subject.name}</option>
                                        ))}
                                    </Form.Control>
                                </Form.Group>
                            </Col>
                            {/* <Col>
                                <Form.Group controlId="collegeFilter">
                                    <Form.Control as="select" value={selectedCollege} onChange={handleCollegeChange}>
                                        <option value="">Select College</option>
                                        {colleges.map(college => (
                                            <option key={college._id} value={college._id}>{college.name}</option>
                                        ))}
                                    </Form.Control>
                                </Form.Group>
                            </Col> */}
                        </Row>
                        <Row className="table-header pb-2 pt-2 GuestHeader">
                            <Col>Roll No</Col>
                            <Col>Course Name</Col>
                            <Col>Subject Name</Col>
                            <Col>Two Marks</Col>
                            <Col>Five Marks</Col>
                            <Col>Ten Marks</Col>
                            <Col>Total Marks</Col>
                        </Row>
                        {filteredMarks.map(mark => (
                            <Row key={mark._id}>
                                <Col>{mark.rollNo}</Col>
                                <Col>{mark.courseName}</Col>
                                <Col>{mark.subjectName}</Col>
                                <Col>{mark.totalTwoMarks}</Col>
                                <Col>{mark.totalFiveMarks}</Col>
                                <Col>{mark.totalTenMarks}</Col>
                                <Col>{mark.totalMarks}</Col>
                            </Row>
                        ))}
                    </Row>

                </div>


            </Container>
        </div >
    );
};

export default Marks;
