import Employee from "./components/Employee";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header>
        <h1>Employee Directory</h1>
        <p>Employee Management System</p>
      </header>

      <main className="employee-list">

        <Employee
          name="Praveena"
          department="Development"
          role="Frontend Developer"
          email="praveena@example.com"
        />

        <Employee
          name="Ramachandran"
          department="Developer"
          role="Fullstack developer"
          email="ramachandran@example.com"
        />

        

        <Employee
          name="Monisha"
          department="Management"
          role="Project Manager"
          email="Monisha@example.com"
        />
        <Employee
          name="Narmadha"
          department="Finance"
          role="Finance manager"
          email="narmadha@example.com"
        />

      </main>

      <footer>
        <p>© 2026 Employee Directory</p>
      </footer>

    </div>
  );
}

export default App;