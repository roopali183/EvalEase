import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import GuestFooter from '../guestLayout/GuestFooter';
import UserHeader from './EvaluatorHeader';

const EvaluatorLeftNavBar = () => {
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
                {/* <NavLink to="/user/dashboard">Dashboard</NavLink> */}
                {/* <NavLink to="/user/categories">Categories</NavLink> */}
                <NavLink to="/evaluator/notifications">Notifications</NavLink>
                <NavLink to="/evaluator/answerSheets">Anwswer Sheets</NavLink>
            </div>
            <div className={`content ${isCollapsed ? 'collapsed' : ''}`}>
                <div className="GuestLayout">
                    <div className="GuestHeader">
                        <UserHeader />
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

export default EvaluatorLeftNavBar;
