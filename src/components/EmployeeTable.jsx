import React from 'react';
import './EmployeeTable.css';

function EmployeeTable({ employees, handleDelete, handleUpdate }) {
    
    return (
        <table className="employee-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Joining Date</th>
                    <th>Department</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees.map((emp) => (
                    <tr key={emp.emp_id}> 
                        <td>{emp.emp_id}</td>
                        <td>{emp.full_name}</td>
                        <td>{emp.age}</td>
                        <td>{emp.email}</td>
                        <td>{emp.joining_date ? emp.joining_date.split('T')[0] : 'N/A'}</td>
                        <td>{emp.department}</td>
                        <td>
                        
                            <button className="btn-update" onClick={() => handleUpdate(emp.emp_id)}>Update</button>
                            <button className="btn-delete" onClick={() => handleDelete(emp.emp_id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default EmployeeTable;