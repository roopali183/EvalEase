import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Modal, Row } from "react-bootstrap";
import {
  getAllAnswerSheets,
  getAllCourses,
  getAllSubjects,
  deleteAnswerSheetById,
  updateErrorTypeById,
  getAllAnswerSheetsByCollege,
  updateAnswerSheetById,
} from "../../utils/api";
import { useCollegeData } from "../../utils/Cookies";

const AnswerSheets = () => {
  const { college: data } = useCollegeData();

  const [answerSheets, setAnswerSheets] = useState([]);
  const [courses, setCourses] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [courseQuery, setCourseQuery] = useState("");
  const [subjectQuery, setSubjectQuery] = useState(""); // State for subject filter
  const [rollNumberQuery, setRollNumberQuery] = useState("");
  const [selectedAnswerSheet, setSelectedAnswerSheet] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const fileBasePath = "http://localhost:8000/"; // Adjust based on your server configuration

  useEffect(() => {
    fetchAnswerSheets();
    fetchCourses();
    fetchSubjects();
  }, []);

  const fetchAnswerSheets = async () => {
    try {
      const response = await getAllAnswerSheetsByCollege(data._id); // Implement your API function to fetch answer sheets
      if (response.ok) {
        const data = await response.json();
        setAnswerSheets(data);
      } else {
        console.error("Failed to fetch answer sheets");
      }
    } catch (error) {
      console.error("Error fetching answer sheets:", error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await getAllCourses(); // Implement your API function to fetch courses
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      } else {
        console.error("Failed to fetch courses");
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const fetchSubjects = async () => {
    try {
      const response = await getAllSubjects(); // Implement your API function to fetch subjects
      if (response.ok) {
        const data = await response.json();
        setSubjects(data);
      } else {
        console.error("Failed to fetch subjects");
      }
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCourseSearchChange = (e) => {
    setCourseQuery(e.target.value);
  };

  const handleSubjectSearchChange = (e) => {
    setSubjectQuery(e.target.value);
  };

  const handleRollNumberSearchChange = (e) => {
    setRollNumberQuery(e.target.value);
  };

  const handleEdit = (answerSheet) => {
    setSelectedAnswerSheet(answerSheet);
    setShowEditModal(true);
  };

  const handleDelete = async (answerSheetId) => {
    try {
      // Implement your API function to delete answer sheet
      const response = await deleteAnswerSheetById(answerSheetId);
      if (response.ok) {
        alert("Answer sheet deleted successfully");
        fetchAnswerSheets();
      } else {
        console.error("Failed to delete answer sheet");
      }
    } catch (error) {
      console.error("Error deleting answer sheet:", error);
    }
  };

  const handleEditSubmit = async (editedAnswerSheet) => {
    try {
      // Implement your API function to update answer sheet
      // const response = await updateErrorTypeById(editedAnswerSheet._id); // Make sure to pass correct ID for update
      // if (response.ok) {
      //     alert('Answer sheet updated successfully');
      //     setShowEditModal(false);
      //     fetchAnswerSheets();
      // } else {
      //     console.error('Failed to update answer sheet');
      // }
    } catch (error) {
      console.error("Error updating answer sheet:", error);
    }
  };

  const handleModalClose = () => {
    setShowEditModal(false);
    setSelectedAnswerSheet(null);
    fetchAnswerSheets();
    fetchCourses();
    fetchSubjects();
  };

  const getCourseName = (courseId) => {
    const course = courses.find((course) => course._id === courseId);
    return course ? course.name : "Unknown Course";
  };

  const filteredAnswerSheets = answerSheets.filter(
    (answerSheet) =>
      (searchQuery === "" ||
        answerSheet.studentName
          .toLowerCase()
          .includes(searchQuery.toLowerCase())) &&
      (courseQuery === "" ||
        getCourseName(answerSheet.course) === courseQuery) &&
      (subjectQuery === "" ||
        answerSheet.subjectName
          .toLowerCase()
          .includes(subjectQuery.toLowerCase())) && // Subject filter condition
      (rollNumberQuery === "" || answerSheet.rollNo.includes(rollNumberQuery))
  );

  return (
    <div>
      <Container className="container-1">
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
              <Form.Group controlId="subjectSearch">
                <Form.Control
                  as="select"
                  placeholder="Search by Subject"
                  value={subjectQuery}
                  onChange={handleSubjectSearchChange}
                >
                  <option value="">Select Subject</option>
                  {subjects.map((subject) => (
                    <option key={subject._id} value={subject.name}>
                      {subject.name}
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

          <div className="pt-4"></div>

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
            <Col xs={12} sm={1} className="text-center">
              Course
            </Col>
            <Col xs={12} sm={2} className="text-center">
              Subject
            </Col>
            <Col xs={12} sm={2} className="text-center">
              Answer Sheet
            </Col>
            <Col xs={12} sm={2} className="text-center">
              Actions
            </Col>
          </Row>

          {filteredAnswerSheets.map((answerSheet, index) => (
            <Row
              key={index}
              className="table-row"
              onMouseEnter={(e) => e.currentTarget.classList.add("hovered")}
              onMouseLeave={(e) => e.currentTarget.classList.remove("hovered")}
            >
              <Col xs={12} sm={1} className="text-center">
                {index + 1}
              </Col>
              <Col xs={12} sm={2} className="text-center">
                {answerSheet.studentName}
              </Col>
              <Col xs={12} sm={2} className="text-center">
                {answerSheet.rollNo}
              </Col>
              <Col xs={12} sm={1} className="text-center">
                {getCourseName(answerSheet.course)}
              </Col>
              <Col xs={12} sm={2} className="text-center">
                {answerSheet.subjectName || "Unknown Subject"}
              </Col>
              <Col xs={12} sm={2} className="text-center">
                {answerSheet.document ? (
                  <Button
                    variant="link"
                    onClick={() =>
                      window.open(
                        `${fileBasePath}${answerSheet.document}`,
                        "_blank"
                      )
                    }
                  >
                    View Sheet
                  </Button>
                ) : (
                  <span>No document available</span>
                )}
              </Col>
              <Col xs={12} sm={1} className="text-center">
                <Button
                  variant="primary"
                  className="mr-2"
                  onClick={() => handleEdit(answerSheet)}
                >
                  Edit
                </Button>
              </Col>
              <Col xs={1}>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(answerSheet._id)}
                >
                  Delete
                </Button>
              </Col>
            </Row>
          ))}
        </div>
      </Container>

      <EditAnswerSheetModal
        show={showEditModal}
        answerSheet={selectedAnswerSheet}
        courses={courses}
        subjects={subjects}
        onHide={handleModalClose}
        onSubmit={handleEditSubmit}
      />
    </div>
  );
};

const EditAnswerSheetModal = ({
  show,
  answerSheet,
  courses,
  subjects,
  onHide,
  onSubmit,
}) => {
  const [editedAnswerSheet, setEditedAnswerSheet] = useState({});
  const [selectedSubject, setSelectedSubject] = useState("");

  useEffect(() => {
    if (answerSheet) {
      setEditedAnswerSheet({
        _id: answerSheet._id,
        studentName: answerSheet.studentName,
        rollNo: answerSheet.rollNo,
        course: answerSheet.course,
        subjectId: answerSheet.subjectId,
        subjectName: answerSheet.subjectName,
      });
      setSelectedSubject(answerSheet.subjectId || "");
    }
  }, [answerSheet]);

  useEffect(() => {
    const selectedSubjectObj = subjects.find(
      (subject) => subject._id === selectedSubject
    );
    if (selectedSubjectObj) {
      setEditedAnswerSheet((prevState) => ({
        ...prevState,
        subjectName: selectedSubjectObj.name,
      }));
    }
  }, [selectedSubject, subjects]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedAnswerSheet((prevState) => ({ ...prevState, [name]: value }));
    if (name === "subjectId") {
      setSelectedSubject(value); // Update selected subject ID
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await updateAnswerSheetById(
        editedAnswerSheet._id,
        editedAnswerSheet
      );

      if (response.ok) {
        alert("Details modified Successfully");
        onSubmit(editedAnswerSheet);
        onHide();
      } else {
        alert("Failed to update answer sheet");
      }
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Edit Answer Sheet</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="studentName">
            <Form.Label>Student Name</Form.Label>
            <Form.Control
              type="text"
              name="studentName"
              value={editedAnswerSheet.studentName || ""}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group controlId="rollNo">
            <Form.Label>Roll Number</Form.Label>
            <Form.Control
              type="text"
              name="rollNo"
              value={editedAnswerSheet.rollNo || ""}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group controlId="course">
            <Form.Label>Course</Form.Label>
            <Form.Control
              as="select"
              name="course"
              value={editedAnswerSheet.course || ""}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course._id} value={course._id}>
                  {course.name}
                </option>
              ))}
            </Form.Control>
          </Form.Group>
          <Form.Group controlId="subjectId">
            <Form.Label>Subject</Form.Label>
            <Form.Control
              as="select"
              name="subjectId"
              value={selectedSubject || ""}
              onChange={handleChange}
            >
              <option value="">Select Subject</option>
              {subjects.map((subject) => (
                <option key={subject._id} value={subject._id}>
                  {subject.name}
                </option>
              ))}
            </Form.Control>
          </Form.Group>
          {/* <Form.Group controlId="subjectName">
            <Form.Label>Subject Name</Form.Label>
            <Form.Control
              type="text"
              name="subjectName"
              value={editedAnswerSheet.subjectName || ""}
              readOnly
            />
          </Form.Group> */}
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
export default AnswerSheets;
