import React, { useEffect, useState } from 'react';
import { approveCollege, getColleges, rejectCollege } from '../../utils/api';
import { Col, Container, Row, Form, Button } from 'react-bootstrap'; // Correct import for Form

const CollegeList = () => {
    const [colleges, setColleges] = useState([]);
    const [searchQuery, setSearchQuery] = useState(''); // State for search query

    useEffect(() => {
        fetchTechExperts();
    }, []);

    const fetchTechExperts = async () => {
        try {
            const response = await getColleges();
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    // const sortedErrorTypes = data.sort((a, b) => a.college.localeCompare(b.college));
                    setColleges(data);
                } else {
                    console.error('Expected an array but got:', data);
                    setColleges([]); // Set colleges to empty array if response is not an array
                }
            } else {
                console.error('Failed to fetch colleges');
            }
        } catch (error) {
            console.error('Error fetching colleges:', error);
        }
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const filteredTechExperts = colleges.filter((college) =>
        college.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleApprove = async (college) => {
        try {
            const response = await approveCollege(college._id);
            if (response.ok) {
                alert("College Approved");
                fetchTechExperts();
            } else {
                console.error('Failed to Approve College');
            }
        } catch (error) {
            console.error('Error deleting college:', error);
        }
    };

    const handleReject = async (college) => {
        try {
            const response = await rejectCollege(college._id);
            if (response.ok) {
                alert("Colege Rejected");
                fetchTechExperts();
            } else {
                console.error('Failed to reject College');
            }
        } catch (error) {
            console.error('Error deleting college:', error);
        }
    };

    return (
        <div>
            <Container className='container-1'>
                <div className="list-container-1 scrollable-list">
                    <Row>
                        <Col xs={12} sm={8}>
                            <h2 className="mb-4">College List</h2>
                        </Col>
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
                    </Row>

                    <Row className="table-header pb-2 pt-2 GuestHeader">
                        <Col xs={12} sm={1} className="text-center">
                            Sl. No.
                        </Col>
                        <Col xs={12} sm={4} className="text-center">
                            Name
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Email
                        </Col>
                        <Col xs={12} sm={3} className="text-center">
                            Address
                        </Col>
                        <Col xs={12} sm={2} className="text-center">
                            Actions
                        </Col>
                    </Row>

                    {filteredTechExperts.map((college, index) => (
                        <Row key={index} className="table-row" onMouseEnter={(e) => e.currentTarget.classList.add('hovered')} onMouseLeave={(e) => e.currentTarget.classList.remove('hovered')}>
                            <Col xs={12} sm={1} className="text-center">
                                {index + 1}
                            </Col>
                            <Col xs={12} sm={4} className="text-center">
                                {college.name}
                            </Col>
                            <Col xs={12} sm={2} className="text-center">
                                {college.email}
                            </Col>
                            <Col xs={12} sm={3} className="text-center">
                                {college.address}
                            </Col>

                            <Col xs={6} sm={2} className="text-center">
                                {
                                    college.approved == false &&
                                    (<Button variant="success" type="button" className="mt-2 signup-button" onClick={() => handleApprove(college)}>
                                        Approve
                                    </Button>)
                                }

                                {
                                    college.approved == true &&
                                    (
                                        <Button variant="danger" type="button" className="mt-2 signup-button" onClick={() => handleReject(college)}>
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

export default CollegeList
