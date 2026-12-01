import React, { useEffect, useState } from 'react';
import { useEvaluatorData } from '../../utils/Cookies';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { deleteAnswerSheetById, getAllCourses, getAllSubjects, getAnswerSheetsBySubject, updateErrorTypeById, createMark, getMarksByAnswerSheetId } from '../../utils/api'; // Update with your API functions

const AnswersListBySubject = () => {
    const { evaluator: evaluatorData } = useEvaluatorData();

    const [answerSheets, setAnswerSheets] = useState([]);
    const [courses, setCourses] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [courseQuery, setCourseQuery] = useState('');
    const [subjectQuery, setSubjectQuery] = useState('');
    const [rollNumberQuery, setRollNumberQuery] = useState('');
    const [selectedAnswerSheet, setSelectedAnswerSheet] = useState(null);
    const [showEnterMarksModal, setShowEnterMarksModal] = useState(false);
    const [marksData, setMarksData] = useState({}); // State to hold marks data

    const fileBasePath = 'http://localhost:8000/';

    useEffect(() => {
        fetchAnswerSheets();
        fetchCourses();
        fetchSubjects();
    }, [evaluatorData]);

    const fetchAnswerSheets = async () => {
        try {
            const response = await getAnswerSheetsBySubject(evaluatorData.subject);
            if (response.ok) {
                const data = await response.json();
                setAnswerSheets(data);
            } else {
                console.error('Failed to fetch answer sheets');
            }
        } catch (error) {
            console.error('Error fetching answer sheets:', error);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await getAllCourses();
            if (response.ok) {
                const data = await response.json();
                setCourses(data);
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
                setSubjects(data);
            } else {
                console.error('Failed to fetch subjects');
            }
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    };

    const fetchMarks = async (answerSheetId) => {
        try {
            const response = await getMarksByAnswerSheetId(answerSheetId);
            if (response.ok) {
                const data = await response.json();
                setMarksData(data);
                console.log(marksData)
            } else {
                console.error('Failed to fetch marks');
            }
        } catch (error) {
            console.error('Error fetching marks:', error);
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

    const enterMarks = async (answerSheet) => {
        setSelectedAnswerSheet(answerSheet);
        setShowEnterMarksModal(true);
        await fetchMarks(answerSheet._id);
    };

    const saveMarksForAnswerSheet = async (data) => {
        try {
            const response = await createMark(data);
            if (response.ok) {
                console.log('Marks saved successfully');
                // Optionally, refresh the answer sheets list or close the modal
                setShowEnterMarksModal(false);
                await fetchAnswerSheets(); // Refresh list
            } else {
                console.error('Failed to save marks');
            }
        } catch (error) {
            console.error('Error saving marks:', error);
        }
    };

    const getCourseName = (courseId) => {
        const course = courses.find(course => course._id === courseId);
        return course ? course.name : 'Unknown Course';
    };

    const filteredAnswerSheets = answerSheets.filter(answerSheet =>
        (searchQuery === '' || answerSheet.studentName.toLowerCase().includes(searchQuery.toLowerCase())) &&
        (courseQuery === '' || getCourseName(answerSheet.course) === courseQuery) &&
        (subjectQuery === '' || answerSheet.subjectName.toLowerCase().includes(subjectQuery.toLowerCase())) &&
        (rollNumberQuery === '' || answerSheet.rollNo.includes(rollNumberQuery))
    );

    return (
        <div>
            <Container className='container-1'>
                <div className="list-container-1 scrollable-list">
                    <Row>
                        <Col xs={12} sm={8}>
                            <h2 className="mb-4">Answer Sheets</h2>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12} sm={3}>
                            <Form.Group controlId="search">
                                <Form.Control
                                    type="text"
                                    placeholder="Search by Name"
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={3}>
                            <Form.Group controlId="courseSearch">
                                <Form.Control
                                    as="select"
                                    placeholder="Search by Course"
                                    value={courseQuery}
                                    onChange={handleCourseSearchChange}
                                >
                                    <option value="">Select Course</option>
                                    {courses.map((course) => (
                                        <option key={course._id} value={course.name}>
                                            {course.name}
                                        </option>
                                    ))}
                                </Form.Control>
                            </Form.Group>
                        </Col>
                        <Col xs={12} sm={3}>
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
                            Subject
                        </Col>
                        <Col xs={12} sm={1} className="text-center">
                            Course
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Answer Sheet
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Enter Marks
                        </Col>

                    </Row>

                    {filteredAnswerSheets.map((answerSheet, index) => (
                        <Row key={index} className="table-row" onMouseEnter={(e) => e.currentTarget.classList.add('hovered')} onMouseLeave={(e) => e.currentTarget.classList.remove('hovered')}>
                            <Col xs={12} sm={1} className="text-center">
                                {index + 1}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {answerSheet.studentName}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {answerSheet.rollNo}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {answerSheet.subjectName}
                            </Col>
                            <Col xs={12} sm={1} className="text-center">
                                {getCourseName(answerSheet.course)}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {answerSheet.document ? (
                                    <Button variant="link" onClick={() => window.open(`${fileBasePath}${answerSheet.document}`, "_blank")}>
                                        View Sheet
                                    </Button>
                                ) : (
                                    <span>No document available</span>
                                )}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                <Button variant="secondary" onClick={() => enterMarks(answerSheet)}>
                                    Enter Marks
                                </Button>
                            </Col>
                        </Row>
                    ))}
                </div>
            </Container>

            <ResultEntryModal
                show={showEnterMarksModal}
                answerSheet={selectedAnswerSheet}
                courses={courses}
                subjects={subjects}
                marksData={marksData}
                onHide={() => setShowEnterMarksModal(false)}
                onSubmit={saveMarksForAnswerSheet}
                onChangeMarks={(newMarksData) => setMarksData(newMarksData)}
            />
        </div>
    );
};

const ResultEntryModal = ({ show, answerSheet, onHide, onSubmit, marksData, onChangeMarks }) => {
    const [saveMarksForAnswerSheet, setSaveMarksForAnswerSheet] = useState({
        answerSheet: '',
        college: '',
        student: '',
        studentName: '',
        rollNo: '',
        course: '',
        subject: '',
        courseName: '',
        subjectName: '',
        twoMarks: 0,
        fiveMarks: 0,
        tenMarks: 0,
        totalTwoMarks: 0,
        totalFiveMarks: 0,
        totalTenMarks: 0,
        totalMarks: 0
    });

    useEffect(() => {
        if (answerSheet) {
            // Initialize state with either existing marks data or defaults
            const initialMarks = {
                answerSheet: answerSheet._id || '',
                college: answerSheet.college || '',
                student: answerSheet.student || '',
                studentName: answerSheet.studentName || '',
                rollNo: answerSheet.rollNo || '',
                course: answerSheet.course || '',
                subject: answerSheet.subject || '',
                courseName: answerSheet.courseName || '',
                subjectName: answerSheet.subjectName || '',
                twoMarks: marksData?.twoMarks ?? 0, // Use optional chaining and default values
                fiveMarks: marksData?.fiveMarks ?? 0,
                tenMarks: marksData?.tenMarks ?? 0,
                totalTwoMarks: (marksData?.twoMarks ?? 0) * 2,
                totalFiveMarks: (marksData?.fiveMarks ?? 0) * 5,
                totalTenMarks: (marksData?.tenMarks ?? 0) * 10,
                totalMarks: (
                    (marksData?.twoMarks ?? 0) * 2 +
                    (marksData?.fiveMarks ?? 0) * 5 +
                    (marksData?.tenMarks ?? 0) * 10
                )
            };
            setSaveMarksForAnswerSheet(initialMarks);
        }
    }, [answerSheet, marksData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const numericValue = parseFloat(value) || 0;

        setSaveMarksForAnswerSheet(prevState => {
            const updatedState = { ...prevState, [name]: numericValue };

            if (name === 'twoMarks') {
                updatedState.totalTwoMarks = numericValue * 2;
            } else if (name === 'fiveMarks') {
                updatedState.totalFiveMarks = numericValue * 5;
            } else if (name === 'tenMarks') {
                updatedState.totalTenMarks = numericValue * 10;
            }

            updatedState.totalMarks = (
                updatedState.totalTwoMarks +
                updatedState.totalFiveMarks +
                updatedState.totalTenMarks
            );

            onChangeMarks(updatedState);

            return updatedState;
        });
    };

    const handleSubmit = () => {
        onSubmit(saveMarksForAnswerSheet);
    };

    return (
        <Modal show={show} onHide={onHide} size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Enter Marks</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row className='pt-2'>
                        <Col xs={6}>
                            <Form.Group controlId="studentName">
                                <Form.Label>Student Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    readOnly
                                    name="studentName"
                                    value={saveMarksForAnswerSheet.studentName || ''}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={6}>
                            <Form.Group controlId="rollNo">
                                <Form.Label>Roll Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    readOnly
                                    name="rollNo"
                                    value={saveMarksForAnswerSheet.rollNo || ''}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row className='pt-3'>
                        <Col xs={6}>
                            <Form.Group controlId="courseName">
                                <Form.Label>Course</Form.Label>
                                <Form.Control
                                    type="text"
                                    readOnly
                                    name="courseName"
                                    value={saveMarksForAnswerSheet.courseName || ''}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={6}>
                            <Form.Group controlId="subjectName">
                                <Form.Label>Subject</Form.Label>
                                <Form.Control
                                    type="text"
                                    readOnly
                                    name="subjectName"
                                    value={saveMarksForAnswerSheet.subjectName || ''}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row className='pt-4'>
                        <Col xs={3}>
                            2 Marks Attempted:
                        </Col>
                        <Col xs={1}>
                            X
                        </Col>
                        <Col xs={3}>
                            <Form.Group controlId="twoMarks">
                                <Form.Control
                                    type="number"
                                    name="twoMarks"
                                    value={saveMarksForAnswerSheet.twoMarks || ''}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={5}>
                            {saveMarksForAnswerSheet.totalTwoMarks || 0}
                        </Col>
                    </Row>

                    <Row className='pt-4'>
                        <Col xs={3}>
                            5 Marks Attempted:
                        </Col>
                        <Col xs={1}>
                            X
                        </Col>
                        <Col xs={3}>
                            <Form.Group controlId="fiveMarks">
                                <Form.Control
                                    type="number"
                                    name="fiveMarks"
                                    value={saveMarksForAnswerSheet.fiveMarks || ''}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={5}>
                            {saveMarksForAnswerSheet.totalFiveMarks || 0}
                        </Col>
                    </Row>

                    <Row className='pt-4'>
                        <Col xs={3}>
                            10 Marks Attempted:
                        </Col>
                        <Col xs={1}>
                            X
                        </Col>
                        <Col xs={3}>
                            <Form.Group controlId="tenMarks">
                                <Form.Control
                                    type="number"
                                    name="tenMarks"
                                    value={saveMarksForAnswerSheet.tenMarks || ''}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={5}>
                            {saveMarksForAnswerSheet.totalTenMarks || 0}
                        </Col>
                    </Row>

                    <Row className='pt-4'>
                        <Col xs={3}>
                            Total Marks Obtained:
                        </Col>
                        <Col xs={1}>

                        </Col>
                        <Col xs={3}>

                        </Col>
                        <Col xs={5}>
                            {saveMarksForAnswerSheet.totalMarks || 0}
                        </Col>
                    </Row>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Close
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                    Save Changes
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AnswersListBySubject;
