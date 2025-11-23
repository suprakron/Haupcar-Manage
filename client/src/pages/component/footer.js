import React from "react";
import '../../styles/css/main.min.css';
import '../../styles/css/homepage.css';
export default function Footer() {
    return (
        <footer id="footer" className="bg-light border-top mt-5">
            <div className="container py-4 d-flex flex-column justify-content-center align-items-center">
                <p className="mb-2 text-muted text-center">
                    &copy; {new Date().getFullYear()}
                    <span className="fw-bold text-primary"> Haupcar</span>
                    <i className="bi bi-heart-fill text-danger ms-1"></i>
                </p>
                <div className="d-flex justify-content-center gap-3 mt-2">
                    <a
                        href="https://www.facebook.com/suprakron.maprachum.3/?locale=th_TH"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted fs-4 d-flex align-items-center justify-content-center bg-white rounded-circle p-2 border"
                        style={{ width: "48px", height: "48px" }}
                    >
                        <i className="bi bi-facebook"></i>
                    </a>
                    <a
                        href="https://github.com/suprakron/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted fs-4 d-flex align-items-center justify-content-center bg-white rounded-circle p-2 border"
                        style={{ width: "48px", height: "48px" }}
                    >
                        <i className="bi bi-github"></i>
                    </a>
                </div>
            </div>
            <button
                type="button"
                className="bbtn btn-primary scrollUp"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{ width: "50px", height: "50px" }}
            >
                <i className="bi bi-arrow-up-circle-fill fs-3"></i>
            </button>
        </footer>
    );
}
