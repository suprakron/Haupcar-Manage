import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import carImage from '../assets/car.png';
export default function CarList() {
    const [cars, setCars] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedCarId, setSelectedCarId] = useState(null);
    const fetchCars = () => {
        fetch('http://localhost:5001/cars')
            .then(res => res.json())
            .then(data => setCars(data))
            .catch(err => console.error(err));
    };
    useEffect(() => {
        fetchCars();
    }, []);
    const handleDelete = (id) => {
        fetch(`http://localhost:5001/cars/${id}`, { method: 'DELETE' })
            .then(() => {
                fetchCars();
                setShowModal(false);
                setSelectedCarId(null);
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>รายละเอียดของรถ</h1>
                <Link to="/addcar" className="btn btn-success">
                    <i className="bi bi-plus-circle me-1"></i> เพิ่มรถใหม่
                </Link>
            </div>

            <div className="row">
                {cars.length > 0 ? (
                    cars.map(car => (
                        <div className="col-md-4 mb-4" key={car.id}>
                            <div className="card shadow-sm h-100">
                                <img src={carImage} className="card-img-top" alt="Car" />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title text-primary fw-bold">{car.carnum}</h5>
                                    <ul className="list-unstyled mb-3">
                                        <li><strong>Brand:</strong> {car.carbrand || '-'}</li>
                                        <li><strong>Model:</strong> {car.carmodel || '-'}</li>
                                        <li><strong>Note:</strong> {car.note || '-'}</li>
                                        <li><strong>Etc:</strong> {car.Etc || '-'}</li>
                                    </ul>
                                    <div className="mt-auto d-flex justify-content-between">
                                        <Link to={`/edit/${car.id}`} className="btn btn-sm btn-outline-primary">
                                            <i className="bi bi-pencil-square me-1"></i> แก้ไข
                                        </Link>

                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => {
                                                setSelectedCarId(car.id);
                                                setShowModal(true);
                                            }}
                                        >
                                            <i className="bi bi-trash me-1"></i> ลบ
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center py-5">
                        <p className="text-muted">ไม่มีข้อมูลรถในระบบ</p>
                    </div>
                )}
            </div>
            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    role="dialog"
                    onClick={() => setShowModal(false)}
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                >
                    <div
                        className="modal-dialog modal-dialog-centered"
                        role="document"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">ยืนยันการลบ</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>คุณต้องการลบรายละเอียดของรถคันนี้ใช่หรือไม่?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>ยกเลิก</button>
                                <button type="button" className="btn btn-danger" onClick={() => handleDelete(selectedCarId)}>ลบ</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
