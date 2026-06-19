import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './EmployeeForm.css';

function EmployeeForm({ onSave, initialData = null }) {
    const navigate = useNavigate(); 
    const [showModal, setShowModal] = useState(false);
    const [errors, setErrors] = useState({});
    const generateAutoId = () => 'EMP-' + Math.floor(1000 + Math.random() * 9000);
    const [employee, setEmployee] = useState({
        emp_id: initialData ? initialData.emp_id : generateAutoId(),
        full_name: '',
        age: '',
        email:'',
        joining_date: '',
        department: '', 
        is_active: true
    });

    useEffect(() => {
        if (initialData) {
            setEmployee(initialData);
        }
    }, [initialData]);
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setEmployee({
            ...employee,
            [name]: type === 'checkbox' ? checked : value
        });
    };
    const validateForm = () => {
        let tempErrors = {};

        if (!employee.full_name.trim()) {
            tempErrors.full_name = "Full Name is required";
        } else if (employee.full_name.trim().length < 3) {
            tempErrors.full_name = "Name must be at least 3 characters long";
        }

        if (!employee.age) {
            tempErrors.age = "Age is required";
        } else if (Number(employee.age) < 21 || Number(employee.age) > 65) {
            tempErrors.age = "Employee age must be between 21 and 65";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!employee.email) {
            tempErrors.email = "Email is required";
        } else if (!emailRegex.test(employee.email)) {
            tempErrors.email = "Invalid email format";
        }

        if (!employee.department) {
            tempErrors.department = "Department selection is required";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return; 
        }
        try {
            await onSave(employee);
            setShowModal(true);
            setErrors({}); 

            if (!initialData) {
                setEmployee({
                    emp_id: generateAutoId(),
                    full_name: '', age: '', email: '', joining_date: '', department: '', is_active: true
                });
            }
        } catch (error) {
            alert("Failed to save: Check if that Email is already taken!");
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="form-container">
                <h3>{initialData ? "Update Employee Profile" : "Register New Employee"}</h3>
                <div className="form-group">
                    <label>Employee ID (Auto-Generated)</label>
                    <input type="text" name="emp_id" className="form-control" value={employee.emp_id} readOnly style={{ backgroundColor: '#e9ecef', cursor: 'not-allowed', fontWeight: 'bold', color: '#555' }} />
                </div>
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="full_name" className="form-control" value={employee.full_name} onChange={handleChange} style={{ border: errors.full_name ? '2px solid #ff4d4d' : '1px solid #ccc' }} />
                    {errors.full_name && <span style={{ color: '#ff4d4d', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.full_name}</span>}
                </div>
                <div className="form-group">
                    <label>Age</label>
                    <input type="number" name="age" className="form-control" value={employee.age} onChange={handleChange} style={{ border: errors.age ? '2px solid #ff4d4d' : '1px solid #ccc' }} />
                    {errors.age && <span style={{ color: '#ff4d4d', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.age}</span>}
                </div>
                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" className="form-control" value={employee.email} onChange={handleChange} style={{ border: errors.email ? '2px solid #ff4d4d' : '1px solid #ccc' }} />
                    {errors.email && <span style={{ color: '#ff4d4d', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
                </div>
                <div className="form-group">
                    <label>Joining Date</label>
                    <input type="date" name="joining_date" className="form-control" value={employee.joining_date ? employee.joining_date.split('T')[0] : ''} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <select name="department" className="form-control" value={employee.department} onChange={handleChange} style={{ backgroundColor: '#ffffff', color: '#333333', cursor: 'pointer', border: errors.department ? '2px solid #ff4d4d' : '1px solid #ccc' }}>
                        <option value="" disabled>Select Department</option>
                        <option value="ENGINEERING">ENGINEERING</option>
                        <option value="HR">HR</option>
                        <option value="MARKETING">MARKETING</option>
                        <option value="FINANCE">FINANCE</option>
                    </select>
                    {errors.department && <span style={{ color: '#ff4d4d', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.department}</span>}
                </div>
                <div className="checkbox-group">
                    <input type="checkbox" name="is_active" id="is_active" checked={employee.is_active} onChange={handleChange} />
                    <label htmlFor="is_active">Active Employment Status</label>
                </div>
                <br />
                <div style={{ display: 'flex', gap: '15px' }}>
                    <button type="submit" className="btn-submit">
                        {initialData ? "Save Updates" : "Save Employee Record"}
                    </button>
                    {!initialData && (
                        <button type="button" className="btn-submit" style={{ backgroundColor: '#17a2b8' }} onClick={() => navigate('/database')}>
                            View Database
                        </button>
                    )}
                </div>
            </form>      
            {showModal && (
                <div style={modalOverlayStyle}>
                    <div style={modalContentStyle}>
                        <h2 style={{ color: '#28a745', marginBottom: '10px' }}>Success</h2>
                        <p style={{ color: '#333', fontSize: '16px', marginBottom: '20px' }}>Employee data saved successfully.</p>
                        <button onClick={() => setShowModal(false)} style={closeButtonStyle}>Close</button>
                    </div>
                </div>
            )}
        </>
    );
}
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 };
const modalContentStyle = { backgroundColor: '#fff', padding: '30px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.2)', minWidth: '300px' };
const closeButtonStyle = { backgroundColor: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' };
export default EmployeeForm; 