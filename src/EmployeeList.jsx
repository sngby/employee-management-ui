function EmployeeList({
                          employees,
                          editEmployeeNumber,
                          onEdit,
                          onDelete,
                          isAdmin
}) {

    return (
        <div>
            <h2>Employee List</h2>
            <ul>
                {employees.map((employee, index) => (
                    <li key={employee.employeeNumber}>
                        {index + 1}. {employee.employeeNumber} - {employee.name} - {employee.department} - {employee.email}
                        {isAdmin && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => onEdit(employee.employeeNumber)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (window.confirm(
                                            `Are you sure you want to delete ${employee.name}?`
                                        )) {
                                            onDelete(employee.employeeNumber);
                                        }
                                    }
                                    }
                                >
                                    Delete
                                </button>
                            </>
                        )
                        }

                    </li>
                ))}
            </ul>
            {editEmployeeNumber && <p>Editing: {editEmployeeNumber}</p>}
        </div>
    );
}

export default EmployeeList;