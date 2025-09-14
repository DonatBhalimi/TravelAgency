import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
    const location = useLocation();
    const [sideMenuOpen, setSideMenuOpen] = useState(false);

    const token = localStorage.getItem("jwtToken");

    const toggleSideMenu = () => {
        setSideMenuOpen(!sideMenuOpen);
    };

    return (
        <>
            <nav className="navbar">
                <button className="browse-button" onClick={toggleSideMenu}>
                    <span className="icon">&#9776;</span>
                    Browse
                </button>
                <div className="navbar-right">
                    {token ? (
                        <>
                            <Link to="/my-bookings" className="navbar-link">
                                My Bookings
                            </Link>
                            <Link to="/my-itineraries" className="navbar-link">
                                My Itineraries
                            </Link>
                            <Link to="/logout" className="navbar-link">
                                Logout
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="navbar-link">
                                Login
                            </Link>
                            <Link to="/register" className="navbar-link">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            <div className={`side-menu ${sideMenuOpen ? "open" : ""}`}>
                <button className="close-button" onClick={toggleSideMenu}>
                    &times;
                </button>
                <ul className="side-menu-links">
                    <li className={location.pathname.startsWith("/travel-packages") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/travel-packages">Travel Packages</Link>
                    </li>
                    <li className={location.pathname.startsWith("/accommodations") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/accommodations">Accommodations</Link>
                    </li>
                    <li className={location.pathname.startsWith("/activities") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/activities">Activities</Link>
                    </li>
                    <li className={location.pathname.startsWith("/attractions") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/attractions">Attractions</Link>
                    </li>
                    <li className={location.pathname.startsWith("/destinations") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/destinations">Destinations</Link>
                    </li>
                    <li className={location.pathname.startsWith("/meals") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/meals">Meals</Link>
                    </li>
                    <li className={location.pathname.startsWith("/transports") ? "active" : ""}>
                        <Link onClick={toggleSideMenu} to="/transports">Transports</Link>
                    </li>
                    {/* Conditional rendering for authentication links */}
                    {token ? (
                        <>
                            <li className={location.pathname.startsWith("/my-bookings") ? "active" : ""}>
                                <Link onClick={toggleSideMenu} to="/my-bookings">My Bookings</Link>
                            </li>
                            <li className={location.pathname.startsWith("/logout") ? "active" : ""}>
                                <Link onClick={toggleSideMenu} to="/logout">Logout</Link>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className={location.pathname.startsWith("/login") ? "active" : ""}>
                                <Link onClick={toggleSideMenu} to="/login">Login</Link>
                            </li>
                            <li className={location.pathname.startsWith("/register") ? "active" : ""}>
                                <Link onClick={toggleSideMenu} to="/register">Register</Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>

            {sideMenuOpen && <div className="side-menu-overlay" onClick={toggleSideMenu}></div>}
        </>
    );
};

export default Navbar;
