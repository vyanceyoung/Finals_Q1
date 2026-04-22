export default function AboutPage() {
  return (
    <div className="container">
      <div className="card">
        <h1>About This App</h1>

        <p>
          This Todo Management System is a full-stack application developed
          using .NET Web API and React with TypeScript.
        </p>

        <h3>Features</h3>
        <ul>
          <li>Add new tasks</li>
          <li>Edit existing tasks</li>
          <li>Delete tasks</li>
          <li>Real-time synchronization with backend API</li>
        </ul>

        <h3>Technologies Used</h3>
        <ul>
          <li>.NET 6 Web API</li>
          <li>React + Vite + TypeScript</li>
          <li>Context API for state management</li>
          <li>Fetch API for backend communication</li>
        </ul>

        <h3>Developer Notes</h3>
        <p>
          This project demonstrates CRUD operations, API integration,
          component-based architecture, and state management using React Context.
        </p>
      </div>
    </div>
  );
}