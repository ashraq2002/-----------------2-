import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../db.js";
const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "amlak_herat_secret_key_2026";
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, officeId: user.officeId },
    JWT_SECRET,
    { expiresIn: "30d" }
  );
};
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, password, role, officeName, district, fullAddress } = req.body;
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: "\u0644\u0637\u0641\u0627\u064B \u062A\u0645\u0627\u0645 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F." });
    }
    const existingUser = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ message: "\u0627\u06CC\u0646 \u0627\u06CC\u0645\u06CC\u0644 \u0642\u0628\u0644\u0627\u064B \u062F\u0631 \u0633\u06CC\u0633\u062A\u0645 \u062B\u0628\u062A \u0634\u062F\u0647 \u0627\u0633\u062A." });
    }
    const userId = "usr-" + Date.now();
    let userOfficeId = void 0;
    if (role === "office_owner" && officeName) {
      userOfficeId = "off-" + Date.now();
      const newOffice = {
        id: userOfficeId,
        ownerId: userId,
        officeName,
        ownerName: name,
        phone,
        district: district || "\u0634\u0647\u0631 \u0646\u0648",
        fullAddress: fullAddress || "\u0647\u0631\u0627\u062A",
        description: "\u062F\u0641\u062A\u0631 \u062C\u062F\u06CC\u062F \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u062F\u0631 \u0647\u0631\u0627\u062A",
        isApproved: true,
        // Auto-approve in demo mode for instant testing!
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      db.offices.push(newOffice);
      db.save('offices', newOffice, 'upsert');
    }
    const newUser = {
      id: userId,
      name,
      email: email.toLowerCase(),
      phone,
      role: role || "user",
      officeId: userOfficeId,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      passwordHash: bcrypt.hashSync(password, 10)
    };
    db.users.push(newUser);
    db.save('users', newUser, 'upsert');
    const token = generateToken(newUser);
    return res.status(201).json({
      message: "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u06CC\u062C\u0627\u062F \u0634\u062F.",
      token,
      user: newUser
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 \u062F\u0631 \u0641\u0631\u0627\u06CC\u0646\u062F \u062B\u0628\u062A \u0646\u0627\u0645." });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "\u0644\u0637\u0641\u0627\u064B \u0627\u06CC\u0645\u06CC\u0644 \u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F." });
    }
    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(400).json({ message: "\u0627\u06CC\u0645\u06CC\u0644 \u06CC\u0627 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A." });
    }
    if (user.isBlocked) {
      return res.status(403).json({ message: "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0634\u0645\u0627 \u0645\u0633\u062F\u0648\u062F \u0634\u062F\u0647 \u0627\u0633\u062A. \u0644\u0637\u0641\u0627\u064B \u0628\u0627 \u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F." });
    }
    const isPasswordValid = user.passwordHash ? bcrypt.compareSync(password, user.passwordHash) : password === "123456";
    if (!isPasswordValid) {
      return res.status(400).json({ message: "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0648\u0627\u0631\u062F \u0634\u062F\u0647 \u0646\u0627\u062F\u0631\u0633\u062A \u0627\u0633\u062A." });
    }
    const token = generateToken(user);
    return res.json({
      message: "\u0648\u0631\u0648\u062F \u0645\u0648\u0641\u0642\u06CC\u062A\u200C\u0622\u0645\u06CC\u0632 \u0628\u0648\u062F.",
      token,
      user
    });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 \u0647\u0646\u06AF\u0627\u0645 \u0648\u0631\u0648\u062F." });
  }
});
router.post("/demo-login", async (req, res) => {
  try {
    const { role } = req.body;
    let user = db.users.find((u) => u.role === role);
    if (!user) {
      user = db.users[0];
    }
    const token = generateToken(user);
    return res.json({
      message: `\u0648\u0631\u0648\u062F \u0622\u0632\u0645\u0627\u06CC\u0634\u06CC \u0628\u0627 \u0646\u0642\u0634 ${user.role} \u0627\u0646\u062C\u0627\u0645 \u0634\u062F.`,
      token,
      user
    });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0648\u0631\u0648\u062F \u0622\u0632\u0645\u0627\u06CC\u0634\u06CC." });
  }
});
router.get("/me", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "\u062A\u0648\u06A9\u0646 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u06CC\u0627 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F." });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = db.users.find((u) => u.id === decoded.id);
    if (!user) {
      return res.status(404).json({ message: "\u06A9\u0627\u0631\u0628\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F." });
    }
    return res.json({ user });
  } catch (err) {
    return res.status(401).json({ message: "\u0627\u0646\u0642\u0636\u0627 \u06CC\u0627 \u0639\u062F\u0645 \u0627\u0639\u062A\u0628\u0627\u0631 \u062A\u0648\u06A9\u0646." });
  }
});
var stdin_default = router;
export {
  stdin_default as default
};
