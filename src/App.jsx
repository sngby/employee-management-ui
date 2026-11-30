import EmployeeForm from "./EmployeeForm.jsx";
import Message from "./Message.jsx";
import EmployeeList from "./EmployeeList.jsx";
import LoginForm from "./LoginForm.jsx";
import { useState } from 'react';

function App() {
    const [employees, setEmployees] = useState([]);
    const [token, setToken] = useState('');
    const [role, setRole] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editEmployeeNumber, setEditEmployeeNumber] = useState(null);
    const [employeeToEdit, setEmployeeToEdit] = useState(null);
    const [success, setSuccess] = useState('');

    async function login(username, password) {
        const response = await fetch('http://localhost:8080/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({username, password})
        });

        if (!response.ok){
            throw new Error('Login failed. Check your username and password.');
        }

        const data = await response.json();
        setToken(data.token);
        setRole(data.role);
        setPassword('');

        await fetchEmployees(data.token);
    }

    function logout() {
        setToken('');
        setRole('');
        setUsername('');
        setPassword('');
        setEmployees([]);
        setError('');
        setSuccess('');
        setEmployeeToEdit(null);
        setEditEmployeeNumber(null);
    }

    function handleLoginError(error) {
        setError(error.message);
        setToken('');
        setEmployees([]);
    }

    function clearLoginError() {
        setError('');
    }

    async function createEmployee(employee) {
        const response = await fetch('http://localhost:8080/employees',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(employee)
            });

        if (!response.ok) {
            if (response.status === 403) {
                throw new Error('You are not authorised to add employees.');
            }

            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create employee');
        }

        await fetchEmployees(token);
    }

    async function updateEmployee(employeeNumber, employee) {
        const response = await fetch(
            `http://localhost:8080/employees/${employeeNumber}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(employee)
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update employee');
        }

        await fetchEmployees(token);
    }

    async function deleteEmployee(employeeNumber) {
        try{
            const response = await fetch(
                `http://localhost:8080/employees/${employeeNumber}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                if (response.status === 403) {
                    throw new Error('You are not authorised to delete employees.');
                }

                throw new Error('Failed to delete employee');
            }

            await fetchEmployees(token);
            setSuccess("Employee deleted successfully");

        } catch (error) {
            setError(error.message);
        }

    }

    async function fetchEmployeeDetails(employeeNumber) {
        const response = await fetch(
            `http://localhost:8080/employees/${employeeNumber}/details`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            if (response.status === 403){
                throw new Error('You are not authorised to view employee details.');
            }

            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch employee details');
        }

        return await response.json();
    }

    async function handleEdit(employeeNumber) {
        try{
            setSuccess('');
            const employee = await fetchEmployeeDetails(employeeNumber);
            setEmployeeToEdit(employee);
            setEditEmployeeNumber(employeeNumber);
        } catch (error) {
            setError(error.message);
        }
    }

    function clearEdit() {
        setEmployeeToEdit(null);
        setEditEmployeeNumber(null);
    }

    function handleSuccess(message) {
        setSuccess(message);
    }

    async function fetchEmployees(accessToken) {

        setLoading(true);
        try{
            const response = await fetch('http://localhost:8080/employees', {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch employees');
            }

            const data = await response.json();
            setEmployees(data);
            setError('');
        } catch(error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Employee Management</h1>

            <LoginForm
                username={username}
                setUsername={setUsername}
                password={password}
                setPassword={setPassword}
                login={login}
                handleLoginError={handleLoginError}
                clearLoginError={clearLoginError}
            />
            {token && (
                <button type="button" onClick={logout}>
                    Logout
                </button>
            )}

            <Message error={error} />
            {success && <p>{success}</p>}

            {token &&
                <>
                    {loading ? (
                        <p>Loading employees...</p>
                    ) : (
                        <>
                            <EmployeeList
                                employees={employees}
                                editEmployeeNumber={editEmployeeNumber}
                                onEdit={handleEdit}
                                onDelete={deleteEmployee}
                                isAdmin={role === 'ADMIN'}
                            />
                            {role === 'ADMIN' && (
                                <EmployeeForm
                                    key={editEmployeeNumber ?? 'new'}
                                    createEmployee={createEmployee}
                                    employeeToEdit={employeeToEdit}
                                    updateEmployee={updateEmployee}
                                    clearEdit={clearEdit}
                                    onSuccess={handleSuccess}
                                />
                            )}

                        </>
                    )}
                </>
            }
        </div>
    )
}
export default App;