function EmployeeList({employees}) {
    return (
        <div>
            <h2>Employee List</h2>
            <ul>
                {employees.map(employee => (
                    <li key={employee.id}>
                        {employee.name} - {employee.department}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default EmployeeList;