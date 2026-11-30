import { useState } from 'react';

function EmployeeForm({
    createEmployee,
    employeeToEdit,
    updateEmployee,
    clearEdit,
    onSuccess
}) {
    const [name, setName] = useState(employeeToEdit?.name ?? '');
    const [department, setDepartment] = useState(employeeToEdit?.department ?? '');
    const [salary, setSalary] = useState(employeeToEdit?.salary ?? '');
    const [email, setEmail] = useState(employeeToEdit?.email ?? '');
    const [errorMessage, setErrorMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setErrorMessage('');
        onSuccess('');

        const employee = {
            name,
            department,
            salary: Number(salary),
            email
        };

        setSubmitting(true);

        try{
            if (employeeToEdit) {
                await updateEmployee(employeeToEdit.employeeNumber, employee);
                clearEdit();
            } else {
                await createEmployee(employee);
            }

            onSuccess(
                employeeToEdit
                    ? 'Employee updated successfully'
                    : 'Employee created successfully'
            );

            setName('');
            setDepartment('');
            setSalary('');
            setEmail('');

        } catch (error) {
            setErrorMessage(error.message);
        } finally {
            setSubmitting(false);
        }

    }

    return (
      <div>
          <h2>{employeeToEdit ? 'Edit Employee' : 'Add Employee'}</h2>

          {errorMessage && <p>{errorMessage}</p>}

          <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Employee Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Department"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Salary"
                value={salary}
                onChange={(event) => setSalary(event.target.value)}
                min="0"
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <button type="submit" disabled={submitting}>
                  {submitting
                    ? 'Saving...'
                      : employeeToEdit ? 'Update Employee' : 'Add Employee'}</button>
          </form>
      </div>
    );
}

export default EmployeeForm;