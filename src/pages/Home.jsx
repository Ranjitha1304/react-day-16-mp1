import { Link } from "react-router-dom";

function Home() {
  // Dummy user IDs (you can fetch this list too if needed)
  const users = [1, 2, 3, 4, 5];

  return (
    <div className="page">
      <h1>Welcome to User Directory</h1>
      <ul>
        {users.map((id) => (
          <li key={id}>
            <Link to={`/user/${id}`}>Go to User {id}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
