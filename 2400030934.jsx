import React from "react";

function Welcome({ name }) {
  return <h2>Welcome, {name}!</h2>;
}

function App() {
  return (
    <div>
      <h1>Student Dashboard</h1>
      <Welcome name="Deepak" />
      <Welcome name="Aisha" />
      <Welcome name="Rahul" />
      <Welcome name="Sneha" />
    </div>
  );
}

export default App;
