import React from 'react';
import { Link } from 'react-router-dom';
function EmptyState(props) {
    return (
        <div
            className="col-lg-6 col-md-8 col-12 mx-auto text-center text-muted py-5 rounded bg-white shadow-sm"
            style={{ border: '3px dashed #0d6efd' }}
        >
            <i className={`${props.icon} mb-3 text-primary`} style={{ fontSize: '42px' }}></i>

            <h4 className="fw-bold text-dark mb-2">{props.title}</h4>

            <p className="text-muted small mb-4">{props.message}</p>

            <Link to="/home" className="btn btn-primary btn-sm px-4 py-2 rounded-pill shadow-sm fw-semibold">
                <i className="fa-solid fa-home me-2"></i> Go to Home
            </Link>
        </div>
    );
}

export default EmptyState;
