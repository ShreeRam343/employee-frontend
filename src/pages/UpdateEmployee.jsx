import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';

function UpdateEmployee() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [initialData, setInitialData] = useState(null);

    useEffect(() => {
        fetch(`https://employee-api-q2ad.onrender.com/api/employees/${id}`)
            .then(response => response.json())
            .then(data => setInitialData(data))
            .catch(error => console.error("Error fetching employee:", error));
    }, [id]);

    const handleUpdate = async (employeeData) => {
        try {
            const response = await fetch(`https://employee-api-q2ad.onrender.com/api/employees/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData),
            });

            if (response.ok) {
                alert("Employee updated successfully!");
                navigate('/database');
            } else {
                alert("Failed to update employee.");
            }
        } catch (error) {
            console.error("Update error:", error);
        }
    };

    if (!initialData) {
        return <h2 style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Loading Employee Data...</h2>;
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
            <EmployeeForm onSave={handleUpdate} initialData={initialData} />
        </div>
    );
}

export default UpdateEmployee;