import User from "../models/User.js";

import multer from "multer";
import fs from "fs";

// ===============================
//  MULTER STORAGE
// ===============================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

export const upload = multer({ storage }).single("photo");

// ===============================
//  GET MY PROFILE
// ===============================
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ===============================
//  UPDATE PROFILE
// ===============================
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.user.id, req.body, {
      new: true,
    });
    res.json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
};

// ===============================
//  UPLOAD PROFILE PHOTO
// ===============================
export const uploadPhoto = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    // delete old photo from folder
    if (user.profilePhoto && fs.existsSync(user.profilePhoto)) {
      fs.unlinkSync(user.profilePhoto);
    }

    user.profilePhoto = req.file.path;
    await user.save();

    res.json({ message: "Photo uploaded", user });
  } catch (err) {
    res.status(500).json({ error: "Photo upload failed" });
  }
};

// ===============================
//  DELETE PROFILE PHOTO
// ===============================
export const deletePhoto = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user.profilePhoto && fs.existsSync(user.profilePhoto)) {
      fs.unlinkSync(user.profilePhoto);
    }

    user.profilePhoto = "";
    await user.save();

    res.json({ message: "Photo deleted", user });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};
