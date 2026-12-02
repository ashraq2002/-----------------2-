import { Router } from "express";
import { db } from "../db.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

// Protect all admin endpoints with requireAdmin
router.use(requireAdmin);

router.get("/stats", (req, res) => {
  try {
    const totalUsers = db.users.length;
    const totalOffices = db.offices.length;
    const pendingOfficesCount = db.offices.filter((o) => !o.isApproved).length;
    const totalProperties = db.properties.length;
    const activePropertiesCount = db.properties.filter((p) => p.status === "available").length;
    const totalInquiriesCount = db.inquiries.length;
    return res.json({
      totalUsers,
      totalOffices,
      pendingOfficesCount,
      totalProperties,
      activePropertiesCount,
      totalInquiriesCount
    });
  } catch (error) {
    return res.status(500).json({ message: "خطا در بارگیری آمار مدیریت." });
  }
});

router.get("/users", (req, res) => {
  try {
    return res.json(db.users);
  } catch (error) {
    return res.status(500).json({ message: "خطا در دریافت لیست کاربران." });
  }
});

router.put("/users/:id/block", (req, res) => {
  try {
    const user = db.users.find((u) => u.id === req.params.id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد." });
    }
    user.isBlocked = !user.isBlocked;
    db.save('users', user, 'upsert');
    return res.json({
      message: user.isBlocked ? "حساب کاربر مسدود شد." : "مسدودی حساب کاربر برطرف شد.",
      user
    });
  } catch (error) {
    return res.status(500).json({ message: "خطا در مسدودسازی کاربر." });
  }
});

export default router;
