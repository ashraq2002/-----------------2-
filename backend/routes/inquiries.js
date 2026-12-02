import { Router } from "express";
import { db } from "../db.js";
import { requireOfficeOwnerOrAdmin } from "../middleware/auth.js";
const router = Router();
router.post("/", (req, res) => {
  try {
    const { propertyId, propertyTitle, officeId, senderName, senderPhone, message } = req.body;
    if (!senderName || !senderPhone || !message) {
      return res.status(400).json({ message: "لطفاً نام، شماره تماس و متن پیام خود را وارد کنید." });
    }
    const newInquiry = {
      id: "inq-" + Date.now(),
      propertyId: propertyId || "general",
      propertyTitle: propertyTitle || "درخواست عمومی به دفتر",
      officeId: officeId || "off-1",
      senderName,
      senderPhone,
      message,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    db.inquiries.unshift(newInquiry);
    db.save('inquiries', newInquiry, 'upsert');
    return res.status(201).json({
      message: "پیام شما با موفقیت به دفتر رهنمای معاملات ارسال گردید. به‌زودی با شما تماس خواهند گرفت.",
      inquiry: newInquiry
    });
  } catch (error) {
    return res.status(500).json({ message: "خطا در ثبت پیام." });
  }
});
router.get("/office/:officeId", requireOfficeOwnerOrAdmin, (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.officeId !== req.params.officeId) {
      return res.status(403).json({ message: "شما فقط مجاز به مشاهده پیام‌های دفتر خود هستید." });
    }
    const leads = db.inquiries.filter((inq) => inq.officeId === req.params.officeId);
    return res.json(leads);
  } catch (error) {
    return res.status(500).json({ message: "خطا در دریافت لیست پیام‌ها." });
  }
});
router.put("/:id/status", requireOfficeOwnerOrAdmin, (req, res) => {
  try {
    const { status } = req.body;
    const inq = db.inquiries.find((i) => i.id === req.params.id);
    if (!inq) {
      return res.status(404).json({ message: "پیام پیدا نشد." });
    }
    if (req.user.role !== 'admin' && req.user.officeId !== inq.officeId) {
      return res.status(403).json({ message: "شما مجاز به تغییر وضعیت پیام سایر دفاتر نیستید." });
    }
    inq.status = status;
    db.save('inquiries', inq, 'upsert');
    return res.json({ message: "وضعیت پیام بروزرسانی شد.", inquiry: inq });
  } catch (error) {
    return res.status(500).json({ message: "خطا در تغییر وضعیت." });
  }
});
var stdin_default = router;
export {
  stdin_default as default
};
