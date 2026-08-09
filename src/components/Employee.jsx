 function Employee({ name, department, role, email }) {
  return (
    <div className="employee-card">
      <h2>{name}</h2>
      <p><strong>Department:</strong> {department}</p>
      <p><strong>Role:</strong> {role}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
}

export default Employee;