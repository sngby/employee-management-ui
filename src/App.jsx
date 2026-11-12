import EmployeeForm from "./EmployeeForm.jsx";
import Message from "./Message.jsx";
import EmployeeList from "./EmployeeList.jsx";
import LoginForm from "./LoginForm.jsx";
import { useEffect, useState } from 'react';

function App() {
    const [employees, setEmployees] = useState([]);
    const [token, setToken] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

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
        setPassword('');
    }

    function handleLoginError(error) {
        setError(error.message);
        setToken('');
        setEmployees([]);
    }

    function clearLoginError() {
        setError('');
    }

    async function getEmployees() {
        const response = await fetch('http://localhost:8080/employees', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if(!response.ok) {
            throw new Error('Failed to fetch employees');
        }

        const data = await response.json();
        return data;
    }

    useEffect(() => {
        if (!token) return;

        getEmployees()
            .then(data => {
                setEmployees(data);
                setError('');
            })
            .catch(error => {
                setError(error.message);
            })
    }, [token]);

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

            {token && !error && <p>Login successful!</p>}

            <Message error={error} />

            {token && !error &&
                <>
                    {loading ? (
                        <p>Loading employees...</p>
                    ) : (
                        <>
                            <EmployeeList
                                employees={employees}
                            />
                            <EmployeeForm/>
                        </>
                    )}
                </>
            }


        </div>
    )
}
export default App;