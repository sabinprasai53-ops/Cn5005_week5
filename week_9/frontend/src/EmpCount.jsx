import { useState, useEffect } from "react";

function EmpCount() {
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(
      "https://musical-space-funicular-97pv4767j9jr29g7-5000.app.github.dev/api/persons/count"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch employee count");
        }
        return response.json();
      })
      .then((data) => {
        setTotalCount(data.totalDocuments);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to connect to server");
      });
  }, []);

  return (
    <div>
      <h2>Total Employees</h2>
      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <p>
          Total number of employees: <strong>{totalCount}</strong>
        </p>
      )}
    </div>
  );
}

export default EmpCount;