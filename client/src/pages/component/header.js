import React from "react";
import { Link } from "react-router-dom";
import logo from '../../assets/logo.png';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import '../../styles/css/main.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function Header() {
    return (
        <header id="header">
            <div className="navbar navbar-light bg-white shadow-sm">
                <div className="container d-flex justify-content-between align-items-center py-2">
                    <Link className="navbar-brand d-flex align-items-center" to="/">
                        <img src={logo} alt="Haupcar Logo" style={{ height: "45px" }} className="me-2 rounded" />
                        <span className="fw-bold text-primary">Haupcar</span>
                    </Link>

                </div>
            </div>
        </header>
    );
}
