import { useState } from "react";

function ProfileCard({ name, role, description }) {
  const [following, setFollowing] = useState(false);

  return (
    <div className="card">
      <div className="avatar">{name[0]}</div>
      <h2>{name}</h2>
      <h4>{role}</h4>
      <p>{description}</p>
      <button
        className={following ? "unfollow" : "follow"}
        onClick={() => setFollowing(!following)}
      >
        {following ? "Unfollow" : "Follow"}
      </button>
      {following && <p className="following-text">✅ You are following {name}!</p>}
    </div>
  );
}

export default ProfileCard;