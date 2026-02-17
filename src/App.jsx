import ProfileCard from "./components/ProfileCard";
import "./App.css";

const profiles = [
  {
    id: 1,
    name: "Pallavi",
    role: "Frontend Developer",
    description: "Loves building beautiful UI with React.",
  },
  {
    id: 2,
    name: "Thaniya",
    role: "Backend Developer",
    description: "Enjoys working with APIs and databases.",
  },
  {
    id: 3,
    name: "Riya",
    role: "UI/UX Designer",
    description: "Passionate about clean and simple design.",
  },
];

function App() {
  return (
    <div className="app">
      <h1>👥 Profile Card System</h1>
      <div className="card-container">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            role={profile.role}
            description={profile.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;