import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import GuestFooter from '../guestLayout/GuestFooter';
import CollegeHeader from './CollegeHeader';

const CollegeLeftNavBar = () => {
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
                {/* <NavLink to="/college/dashboard">Dashboard</NavLink> */}
                {/* <NavLink to="/user/categories">Categories</NavLink> */}
                <NavLink to="/college/notifications">Notifications</NavLink>
                <NavLink to="/college/studentList">Students List</NavLink>
                <NavLink to="/college/uploadAnswers">Upload Answer Sheets</NavLink>
                <NavLink to="/college/answers">Answer Sheets</NavLink>
                <NavLink to="/college/marks">Marks Details</NavLink>
            </div>
            <div className={`content ${isCollapsed ? 'collapsed' : ''}`}>
                <div className="GuestLayout">
                    <div className="GuestHeader">
                        <CollegeHeader />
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

export default CollegeLeftNavBar;
