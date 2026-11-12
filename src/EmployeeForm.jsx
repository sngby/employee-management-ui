import { useState } from 'react';

function EmployeeForm() {
    const [id, setId] = useState('');
    const [name, setName] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');
    const [email, setEmail] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        console.log(name, department);
    }

    return (
      <div>
          <h2>Add Employee</h2>

          <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Employee Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              <input
                type="text"
                placeholder="Department"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
              />

              <button type="submit">Add Employee</button>
          </form>
      </div>
    );
}

export default EmployeeForm;