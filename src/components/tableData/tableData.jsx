import React from "react";

const App = () => {
  const students = [
    { name: "Uday", age: "24", city: "Latur" },
    { name: "Aman", age: "25", city: "Latur" },
    { name: "Siddharth", age: "24", city: "Pune" },
    { name: "Basu", age: "28", city: "Pune" },
  ];

  return (
    <div className="table-container">
      <h2>Students Table</h2>
      <table border={1} cellSpacing={2} cellPadding={3}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
