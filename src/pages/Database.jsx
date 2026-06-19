import React, { useState, useEffect } from 'react';
import EmployeeTable from '../components/EmployeeTable';

function Database() {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        fetch('https://employee-api-q2ad.onrender.com/api/employees')
            .then(res => res.json())
            .then(data => setEmployees(data))
            .catch(err => console.error("Error fetching:", err));
    }, []);

    const handleDelete = async (emp_id) => {
        if (!emp_id) {
            alert("Error: This employee is missing an ID.");
            return;
        }

        if (window.confirm(`Are you sure you want to delete employee ID: ${emp_id}?`)) {
            try {
                const response = await fetch(`https://employee-api-q2ad.onrender.com/api/employees/${emp_id}`, {
                    method: 'DELETE',
                });
                
                if (response.ok) {
                    setEmployees(employees.filter(emp => emp.emp_id !== emp_id));
                    alert("Deleted successfully!");
                } else {
                    alert("Failed to delete from the database.");
                }
            } catch (err) {
                console.error("Error deleting record:", err);
            }
        }
    };

    const handleUpdate = (emp_id) => {
        if (!emp_id) return;
        window.location.href = `/update/${emp_id}`;
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '20px' }}>Employee Database</h2>
            <EmployeeTable employees={employees} handleDelete={handleDelete} handleUpdate={handleUpdate} />
        </div>
    );
}

export default Database;