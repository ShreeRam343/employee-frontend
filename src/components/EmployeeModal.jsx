import React from   "react";
import './EmployeeModal.css';

function EmployeeModal({isOpen,employee,onClose}) {
    if(!isOpen || !employee) return null;

    return(
        <div className ="model-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropogation()}>
                <h2 className="modal-header">Employee Profile</h2>
                <div className="modal-body">
                        <p><strong>Name: </strong> {employee.name}</p>
                        <p><strong>Age: </strong> {employee.age}</p>
                        <p><strong>Email: </strong> {employee.email}</p>
                        <p><strong>Joining Date: </strong> {employee.joining_date}</p>
                        <p><strong>Department: </strong> {employee.department}</p>
                          <p><strong>Status: </strong> {employee.is_active ? "Active" : "Inactive"}</p>
                </div>
                <div className="modal-footer">
         <button className="btn-secondary" onClick={onClose}> Dismiss</button>

                </div>

            </div>

        </div>
    );
}
export default EmployeeModal;