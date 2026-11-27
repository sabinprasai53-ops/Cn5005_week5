import { Routes, Route, Link } from "react-router-dom";

import AddEmployee from "./AddEmp";
import EmployeeList from "./EmpList";
import UpdateEmployees from "./EmpUpdate";
import EmpCount from "./EmpCount";

function MyApp() {
  return (
    <div>
      <h1>Employee Management System</h1>

      <nav>
        <ul>
          <li>
            <Link to="/">EmployeeList</Link>
          </li>

          <li>
            <Link to="/add">AddEmployee</Link>
          </li>

          <li>
            <Link to="/update">UpdateEmployees</Link>
          </li>

          <li>
            <Link to="/count">EmployeeCount</Link>
          </li>
        </ul>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<EmployeeList />} />

        <Route path="/add" element={<AddEmployee />} />

        <Route path="/update" element={<UpdateEmployees />} />

        <Route path="/count" element={<EmpCount />} />
      </Routes>
    </div>
  );
}

export default MyApp;