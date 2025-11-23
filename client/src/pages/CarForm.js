import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function CarForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState({
        carnum: '',
        carbrand: '',
        carmodel: '',
        note: '',
        Etc: ''
    });
    useEffect(() => {
        if (id) {
            fetch(`http://localhost:5001/cars/${id}`)
                .then(res => res.json())
                .then(data => setCar(data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const handleChange = e => {
        setCar({ ...car, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        const method = id ? 'PUT' : 'POST';
        const url = id ? `http://localhost:5001/cars/${id}` : 'http://localhost:5001/cars';
        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(car)
        })
            .then(() => navigate('/'))
            .catch(err => console.error(err));
    };

    return (
        <div className="container py-5">
            <div className="card border-0 shadow-sm p-4">
                <h1 className="mb-4">{id ? "แก้ไขรถยนต์" : "เพิ่มรถยนต์"}</h1>
                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Registration:</label>
                        <input
                            name="carnum"
                            value={car.carnum}
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Brand:</label>
                        <input
                            name="carbrand"
                            value={car.carbrand}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Model:</label>
                        <input
                            name="carmodel"
                            value={car.carmodel}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Note:</label>
                        <input
                            name="note"
                            value={car.note}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Etc:</label>
                        <input
                            name="Etc"
                            value={car.Etc}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>

                    <button type="submit" className={`btn ${id ? "btn-primary" : "btn-success"}`}>
                        {id ? "อัพเดท" : "เพิ่มรถ"}
                    </button>
                </form>
            </div>
        </div>
    );
}
