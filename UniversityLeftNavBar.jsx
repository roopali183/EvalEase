import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Outlet, NavLink } from 'react-router-dom';
import GuestFooter from '../guestLayout/GuestFooter';
import UniversityHeader from './UniversityHeader'

const UniversityLeftNavBar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    return (
        <div>
            <button className="toggle-btn" onClick={toggleSidebar}>
                {isCollapsed ? '☰' : '✖'}
            </button>
            <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
                {/* <NavLink to="/admin/dashboard">Dashboard</NavLink>
                <NavLink to="/admin/categories">Categories</NavLink> */}
                <NavLink to="/university/notifications">Set Notifications</NavLink>
                <NavLink to="/university/collegeList">College List</NavLink>
                <NavLink to="/university/evaluatorList">Evaluator List</NavLink>
                <NavLink to="/university/course">Add Courses</NavLink>
                <NavLink to="/university/subject">Add Subjects</NavLink>
                <NavLink to="/university/marks">Marks List</NavLink>

            </div>
            <div className={`content ${isCollapsed ? 'collapsed' : ''}`}>
                <div className="GuestLayout">
                    <div className="GuestHeader">
                        <UniversityHeader />
                    </div>
                    <div className="Outlet">
                        <Outlet />
                    </div>
                    <div className="GuestFooter">
                        <GuestFooter />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UniversityLeftNavBar;
