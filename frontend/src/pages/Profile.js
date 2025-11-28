import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    const { data } = await API.get("/users/me");
    setUser(data);
  };

  useEffect(() => {
    load();
  }, []);

  if (!user) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h3>My Profile</h3>

      <div className="card p-3 shadow-sm mt-3">

        {/* PROFILE PHOTO */}
        <div className="text-center">
          {user.profilePhoto ? (
            <img
              src={`http://localhost:5000/${user.profilePhoto}`}
              alt="Profile"
              style={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #ddd"
              }}
            />
          ) : (
            <div
              style={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                background: "#e4e4e4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                color: "#555"
              }}
            >
              No Photo
            </div>
          )}

          <div className="mt-3">
            {/* Upload new */}
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const formData = new FormData();
                formData.append("photo", e.target.files[0]);
                await API.put("/users/photo", formData);
                load();
              }}
            />

            {/* Delete */}
            {user.profilePhoto && (
              <button
                className="btn btn-danger btn-sm mt-2"
                onClick={async () => {
                  await API.delete("/users/photo");
                  load();
                }}
              >
                Delete Photo
              </button>
            )}
          </div>
        </div>

        <h4 className="mt-3">{user.name}</h4>
        <p className="text-muted">{user.email}</p>

        {user.headline && <p><b>Headline:</b> {user.headline}</p>}

        <div>
          <b>Skills:</b><br />
          {user.skills?.map((s, i) => (
            <span key={i} className="badge bg-primary me-2">{s}</span>
          ))}
        </div>

        <button
          className="btn btn-success mt-3"
          onClick={() => navigate("/edit-profile")}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
}
