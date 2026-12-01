import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { findStudentByRollNo, getAllSubjects, getCourseByID, saveAnswerSheet } from '../../utils/api';
import { useCollegeData } from '../../utils/Cookies';

const UploadAnswersSheets = () => {
    const { college: collegeData } = useCollegeData();
    const [student, setStudent] = useState({});
    const [errors, setErrors] = useState({});
    const [rollNo, setRollNo] = useState('');
    const [subjects, setSubjects] = useState([]);

    const [formData, setFormData] = useState({
        college: collegeData._id,
        student: '',
        studentName: '',
        rollNo: '',
        subject: '',
        subjectName: '',
        course: '',
        courseName: '',
        document: null,
    });

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        try {
            const response = await getAllSubjects();
            if (response.ok) {
                const data = await response.json();
                const sortedSubjects = data.sort((a, b) => a.name.localeCompare(b.name));
                setSubjects(sortedSubjects);
            } else {
                console.error('Failed to fetch subjects');
            }
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    };

    const validateForm = () => {
        let errors = {};
        if (!formData.subject) {
            errors.subject = 'Subject is required';
        }
        if (!formData.document) {
            errors.document = 'File is required';
        }
        return errors;
    };

    const validateStudentSearch = () => {
        let errors = {};
        if (!rollNo) {
            errors.rollNo = 'Roll No is required';
        }
        return errors;
    };

    const getStudentByRollNo = async (e) => {
        e.preventDefault();

        const errors = validateStudentSearch();
        if (Object.keys(errors).length > 0) {
            setErrors(errors);
            return;
        }

        try {
            const response = await findStudentByRollNo(rollNo);
            if (response.ok) {
                const data = await response.json();
                setStudent(data);
                setRollNo('');
                setFormData({ ...formData, student: data._id });
                setErrors({});
            } else {
                const errorData = await response.json();
                setErrors({ server: errorData.message });
            }
        } catch (error) {
            setErrors({ server: error.message });
        }
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const file = files[0];
        const maxSize = 2 * 1024 * 1024; // 2MB

        if (file) {
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
            if (!validTypes.includes(file.type)) {
                setErrors({ ...errors, [name]: 'Invalid file type. Only JPG, JPEG, PNG and PDF are allowed.' });
                setFormData({ ...formData, [name]: null });
                return;
            }

            if (file.size > maxSize) {
                setErrors({ ...errors, [name]: 'File size exceeds the limit of 2MB.' });
                setFormData({ ...formData, [name]: null });
                return;
            }

            if (name === 'sheet') {
                const { [name]: removedError, ...remainingErrors } = errors;
                setErrors(remainingErrors);
                setFormData({ ...formData, document: file });
            }
        }
    };

    const handleSubjectChange = (e) => {
        const selectedSubjectId = e.target.value;
        const selectedSubject = subjects.find(subject => subject._id === selectedSubjectId);

        setFormData({
            ...formData,
            subject: selectedSubjectId,
            subjectName: selectedSubject ? selectedSubject.name : '',
            course: selectedSubject ? selectedSubject.course : '',
        });
    };

    const saveFormData = async (e) => {
        e.preventDefault();

        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setErrors(errors);
            return;
        }

        const form = new FormData();
        form.append('student', student._id);
        form.append('college', collegeData._id);
        form.append('subject', formData.subject);
        form.append('subjectName', formData.subjectName);
        form.append('course', student.course);
        form.append('studentName', `${student.firstName} ${student.lastName}`);
        form.append('rollNo', student.rollNo);

        try {
            const res = await getCourseByID(student.course);
            if (res.ok) {
                const data = await res.json();
                form.append('courseName', data.name);
            }
        } catch (error) {
            console.error('Error fetching course:', error);
        }

        form.append('document', formData.document);

        try {
            const response = await saveAnswerSheet(form);
            if (response.ok) {
                alert("Form Submitted Successfully");
                setFormData({
                    college: collegeData._id,
                    student: '',
                    studentName: '',
                    rollNo: '',
                    subject: '',
                    subjectName: '',
                    course: '',
                    courseName: '',
                    document: null,
                });
                setStudent({});
                setErrors({});
                document.getElementById("sheet").value = ""; // Reset file input
            } else {
                const errorData = await response.json();
                setErrors({ server: errorData.message });
            }
        } catch (error) {
            console.error('Failed to save form data:', error.message);
            setErrors({ server: error.message });
        }
    };

    const [modalShow, setModalShow] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);

    const handleViewDocument = (document) => {
        if (document) {
            setSelectedDocument(URL.createObjectURL(document));
            setModalShow(true);
        }
    };

    const DocumentModal = ({ document, show, onHide }) => (
        <Modal show={show} onHide={onHide} size="lg" centered>
            <Modal.Header closeButton>
                <Modal.Title>View Document</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <embed src={document} type="application/pdf" width="100%" height="500px" />
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );

    return (
        <div>
            <Form onSubmit={getStudentByRollNo}>
                <Container className='container-1'>
                    <div className='list-container-2'>
                        <Row className='pt-3'>
                            <Col xs={2}></Col>
                            <Col xs={12} sm={6}>
                                <Form.Group controlId="rollNo" className='pb-4'>
                                    <Form.Control
                                        className="large-input"
                                        type="text"
                                        name="rollNo"
                                        value={rollNo}
                                        onChange={(e) => setRollNo(e.target.value)}
                                        isInvalid={!!errors.rollNo}
                                        placeholder="Roll Number"
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.rollNo}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col xs={2}>
                                <Button variant='primary' type="submit">Search</Button>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </Form>

            <Form onSubmit={saveFormData}>
                <Container className='container-1'>
                    <div className='form-3'>
                        {errors.server && (
                            <div className="alert alert-danger">{errors.server}</div>
                        )}
                        <Row className='pt-2'>
                            <Col xs={4}>Student Name:</Col>
                            <Col xs={8}>{student.firstName} {student.lastName}</Col>
                        </Row>
                        <Row className='pt-3'>
                            <Col xs={4}>Roll No:</Col>
                            <Col xs={8}>{student.rollNo}</Col>
                        </Row>
                        <Row className='pt-3'>
                            <Col xs={4}>Select Subject:</Col>
                            <Col xs={8}>
                                <Form.Group controlId="subjectSelect">
                                    <Form.Control
                                        as="select"
                                        value={formData.subject}
                                        onChange={handleSubjectChange}
                                        isInvalid={!!errors.subject}
                                    >
                                        <option value="">Select a subject</option>
                                        {subjects.map((subject) => (
                                            <option key={subject._id} value={subject._id}>{subject.name}</option>
                                        ))}
                                    </Form.Control>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.subject}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row className='pt-3'>
                            <Col xs={4}>Upload:</Col>
                            <Col xs={12} sm={5}>
                                <Form.Group controlId="sheet" className="pb-4">
                                    <Form.Control
                                        type="file"
                                        name="sheet"
                                        onChange={handleFileChange}
                                        isInvalid={!!errors.document}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.document}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col xs={12} sm={3}>
                                {formData.document &&
                                    <Button onClick={() => handleViewDocument(formData.document)}>View</Button>}
                            </Col>
                        </Row>
                        <Row className='pt-3'>
                            <Col xs={12} sm={5}></Col>
                            <Col xs={12} sm={2}>
                                <Button variant='primary' type="submit">Save</Button>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </Form>

            <DocumentModal document={selectedDocument} show={modalShow} onHide={() => setModalShow(false)} />
        </div>
    );
};

export default UploadAnswersSheets;
