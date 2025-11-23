import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../styles/css/main.min.css';
import '../styles/css/homepage.css';
import carImage from '../assets/car.png';
export default function Homepage() {
    const [cars, setCars] = useState([]);
    const fetchCars = () => {
        fetch('http://localhost:5001/cars')
            .then(res => res.json())
            .then(data => setCars(data))
            .catch(err => console.error(err));
    };
    useEffect(() => {
        fetchCars();
    }, []);
    return (
        <main id="main" role="main">
            <section className="jumbotron text-center" id="mainBanner">
                <div className="container">
                    <h1 className="jumbotron-heading">การจัดการรถในแต่ละรุ่น</h1>
                    <p className="lead text-muted">
                        แอปพลิเคชันนี้ คุณสามารถเพิ่ม แก้ไข และดูรายการรถทั้งหมดได้อย่างง่ายดาย
                    </p>
                    <p>
                        <Link to="/carslist" className="btn btn-primary my-2">
                            ดูรายการรถ
                        </Link>
                        <Link to="/addcar" className="btn btn-secondary my-2 ms-2">
                            เพิ่มรถใหม่
                        </Link>
                    </p>
                </div>
            </section>

            <div className="album py-5 bg-light">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12" id="collection-heading">
                            <span>รายละเอียดของรถ</span>
                        </div>
                    </div>
                    <div className="row">
                        {cars.length === 0 && (
                            <div className="col-12 text-center">
                                <p className="text-muted">ไม่มีข้อมูลรถในระบบ</p>
                            </div>
                        )}
                        {cars.map(car => (
                            <div className="col-md-4" key={car.id}>
                                <div className="card mb-4 box-shadow">
                                    <img className="card-img-top" src={carImage} alt={car.carnum} />
                                    <div className="card-body">
                                        <h5 className="card-title text-primary fw-bold">{car.carnum}</h5>

                                        <ul className="list-unstyled mb-3">
                                            <li><strong>Brand:</strong> {car.carbrand || '-'}</li>
                                            <li><strong>Model:</strong> {car.carmodel || '-'}</li>
                                            <li><strong>Note:</strong> {car.note || '-'}</li>
                                            <li><strong>Etc:</strong> {car.Etc || '-'}</li>
                                        </ul>

                                        <div className="d-flex justify-content-between align-items-center">
                                            <div className="btn-group">
                                                <Link to={`/edit/${car.id}`} className="btn btn-sm btn-outline-primary">
                                                    <i className="bi bi-pencil-square me-1"></i> แก้ไข
                                                </Link>
                                                <Link to={`/carslist`} className="btn btn-sm btn-outline-secondary">
                                                    <i className="bi bi-eye me-1"></i> ดู
                                                </Link>
                                            </div>
                                            <span className="badge bg-info text-dark">ID: {car.id}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <a href="#" className="btn btn-primary scrollUp">
                <i className="bi bi-arrow-up-circle-fill fs-3"></i>
            </a>
        </main>
    );
}