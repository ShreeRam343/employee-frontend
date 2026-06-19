import React, { useState } from 'react';
import './SearchEmployee.css';

function SearchEmployee() {
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState([]);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        try {
            const response = await fetch(`https://employee-api-q2ad.onrender.com/api/employees/search/${searchQuery.trim()}`);
            if (response.ok) {
                const data = await response.json();
                
                if (data.length > 0) {
                    setResults(data);
                    setError('');
                } else {
                    setResults([]);
                    setError('No employees found matching your search criteria.');
                }
            } else {
                setResults([]);
                setError('Error fetching search results from server.');
            }
        } catch (err) {
            setResults([]);
            setError('Server error connecting to database.');
        }
    };
    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', color: 'white', textAlign: 'center' }}>
            <h2>Search Employee</h2>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Search by ID, Name, or Department..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ padding: '10px', width: '300px', borderRadius: '5px', border: 'none' }}
                    required
                />
                <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Search
                </button>
            </form>

            {error && <p style={{ color: '#ff4c4c', marginTop: '20px' }}>{error}</p>}

            {results.length > 0 && (
                <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {results.map((emp) => (
                        <div key={emp.emp_id} style={{ backgroundColor: '#333', padding: '20px', borderRadius: '8px', textAlign: 'left' }}>
                            <h3>Employee Profile: {emp.full_name}</h3>
                            <hr style={{ borderColor: '#555' }} />
                            <p><strong>ID:</strong> {emp.emp_id}</p>
                            <p><strong>Name:</strong> {emp.full_name}</p>
                            <p><strong>Email:</strong> {emp.email}</p>
                            <p><strong>Department:</strong> {emp.department}</p>
                            <p><strong>Status:</strong> {emp.is_active ? 'Active' : 'Inactive'}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default SearchEmployee;
