import React from 'react';
import EmployeeForm from '../components/EmployeeForm';

function Home() {
    const handleSave = async (employeeData) => {
        const response = await fetch('https://employee-api-q2ad.onrender.com/api/employees', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(employeeData),
        });

        if (!response.ok) {
            throw new Error('Failed to save employee');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
            <EmployeeForm onSave={handleSave} />
        </div>
    );
}

export default Home;