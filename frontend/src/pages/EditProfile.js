import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const [p, setP] = useState({
    headline: "",
    skills: "",
    experience: [],
    profilePhoto: ""
  });

  const [newPhoto, setNewPhoto] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    const { data } = await API.get("/users/me");

    setP({
      headline: data.headline || "",
      skills: data.skills?.join(",") || "",
      experience:
        data.experience?.length > 0
          ? data.experience
          : [
              {
                company: "",
                role: "",
                startDate: "",
                endDate: "",
                description: ""
              }
            ],
      profilePhoto: data.profilePhoto || ""
    });
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (e) => {
    e.preventDefault();

    const payload = {
      headline: p.headline,
      skills: p.skills.split(",").map((s) => s.trim()),
      experience: p.experience
    };

    await API.put("/users/me", payload);
    alert("Profile updated!");
    navigate("/profile");
  };

  // 🔵 Upload profile photo
  const uploadPhoto = async () => {
    if (!newPhoto) return alert("Please select a photo!");

    const formData = new FormData();
    formData.append("photo", newPhoto);

    const { data } = await API.put("/users/photo", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("Photo updated!");
    setP({ ...p, profilePhoto: data.user.profilePhoto });
    setNewPhoto(null);
  };

  // 🔴 Delete profile photo
  const deletePhoto = async () => {
    if (!window.confirm("Delete your profile photo?")) return;

    await API.delete("/users/photo");
    alert("Photo deleted!");

    setP({ ...p, profilePhoto: "" });
  };

  return (
    <div className="container mt-4 col-md-8">
      <h3>Edit Profile</h3>

      <div className="card p-3 shadow-sm mt-3">

        {/* ======================
            PROFILE PHOTO SECTION
        ======================= */}
        <h5>Profile Photo</h5>

        {p.profilePhoto ? (
          <img
            src={`http://localhost:5000/${p.profilePhoto}`}
            alt="profile"
            className="rounded-circle"
            width={120}
            height={120}
          />
        ) : (
          <p>No photo uploaded</p>
        )}

        <input
          type="file"
          accept="image/*"
          className="mt-2"
          onChange={(e) => setNewPhoto(e.target.files[0])}
        />

        <button className="btn btn-primary mt-2" onClick={uploadPhoto}>
          Upload / Change Photo
        </button>

        {p.profilePhoto && (
          <button className="btn btn-danger mt-2 ms-2" onClick={deletePhoto}>
            Delete Photo
          </button>
        )}

        <hr />

        {/* ======================
            BASIC PROFILE DETAILS
        ======================= */}
        <form onSubmit={save}>
          <label>Headline</label>
          <input
            className="form-control"
            value={p.headline}
            onChange={(e) => setP({ ...p, headline: e.target.value })}
          />

          <label className="mt-2">Skills (comma separated)</label>
          <input
            className="form-control"
            value={p.skills}
            onChange={(e) => setP({ ...p, skills: e.target.value })}
          />

          <h5 className="mt-3">Experience</h5>

          {p.experience.map((ex, idx) => (
            <div className="border p-2 mb-3 rounded" key={idx}>
              <label>Company</label>
              <input
                className="form-control"
                value={ex.company}
                onChange={(e) => {
                  const list = [...p.experience];
                  list[idx].company = e.target.value;
                  setP({ ...p, experience: list });
                }}
              />

              <label>Role</label>
              <input
                className="form-control"
                value={ex.role}
                onChange={(e) => {
                  const list = [...p.experience];
                  list[idx].role = e.target.value;
                  setP({ ...p, experience: list });
                }}
              />

              <label>Start Date</label>
              <input
                type="date"
                className="form-control"
                value={ex.startDate?.slice(0, 10)}
                onChange={(e) => {
                  const list = [...p.experience];
                  list[idx].startDate = e.target.value;
                  setP({ ...p, experience: list });
                }}
              />

              <label>End Date</label>
              <input
                type="date"
                className="form-control"
                value={ex.endDate?.slice(0, 10)}
                onChange={(e) => {
                  const list = [...p.experience];
                  list[idx].endDate = e.target.value;
                  setP({ ...p, experience: list });
                }}
              />

              <label>Description</label>
              <textarea
                className="form-control"
                rows="2"
                value={ex.description}
                onChange={(e) => {
                  const list = [...p.experience];
                  list[idx].description = e.target.value;
                  setP({ ...p, experience: list });
                }}
              ></textarea>
            </div>
          ))}

          <button className="btn btn-success mt-3 w-100">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
