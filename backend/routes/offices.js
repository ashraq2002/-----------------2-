import { Router } from "express";
import { db } from "../db.js";
import { requireAuth, requireAdmin, requireOfficeOwnerOrAdmin } from "../middleware/auth.js";
const router = Router();
router.get("/", (req, res) => {
  try {
    const { district, search, status } = req.query;
    let list = [...db.offices];
    if (status === "all") {
    } else if (status === "pending") {
      list = list.filter((o) => !o.isApproved);
    } else {
      list = list.filter((o) => o.isApproved);
    }
    if (district && district !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") {
      list = list.filter((o) => o.district === String(district));
    }
    if (search) {
      const q = String(search).toLowerCase();
      list = list.filter(
        (o) => o.officeName.toLowerCase().includes(q) || o.ownerName.toLowerCase().includes(q) || o.fullAddress.toLowerCase().includes(q)
      );
    }
    const result = list.map((office) => {
      const activeListings = db.properties.filter(
        (p) => p.officeId === office.id && p.status === "available"
      ).length;
      return {
        ...office,
        totalListingsCount: activeListings
      };
    });
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 \u0647\u0646\u06AF\u0627\u0645 \u062F\u0631\u06CC\u0627\u0641\u062A \u0644\u06CC\u0633\u062A \u062F\u0641\u0627\u062A\u0631." });
  }
});
router.get("/:id", (req, res) => {
  try {
    const office = db.offices.find((o) => o.id === req.params.id);
    if (!office) {
      return res.status(404).json({ message: "\u062F\u0641\u062A\u0631 \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F." });
    }
    const officeProperties = db.properties.filter((p) => p.officeId === office.id);
    return res.json({
      office: {
        ...office,
        totalListingsCount: officeProperties.length
      },
      properties: officeProperties
    });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 \u0647\u0646\u06AF\u0627\u0645 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0641\u062A\u0631." });
  }
});
router.post("/", (req, res) => {
  try {
    const { ownerId, officeName, ownerName, phone, whatsapp, telegram, instagram, district, fullAddress, logoUrl, description } = req.body;
    if (!officeName || !ownerName || !phone || !district || !fullAddress) {
      return res.status(400).json({ message: "\u0644\u0637\u0641\u0627\u064B \u062A\u0645\u0627\u0645\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0644\u0632\u0627\u0645\u06CC \u062F\u0641\u062A\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F." });
    }
    const newOffice = {
      id: "off-" + Date.now(),
      ownerId: ownerId || "usr-anon",
      officeName,
      ownerName,
      phone,
      whatsapp: whatsapp || phone,
      telegram,
      instagram,
      district,
      fullAddress,
      logoUrl: logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=300&q=80",
      description: description || "\u062F\u0641\u062A\u0631 \u0631\u0633\u0645\u06CC \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u062F\u0631 \u0648\u0644\u0627\u06CC\u062A \u0647\u0631\u0627\u062A.",
      isApproved: true,
      // Auto-approve for demo speed!
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.offices.push(newOffice);
    db.save('offices', newOffice, 'upsert');
    const user = db.users.find((u) => u.id === ownerId);
    if (user) {
      user.officeId = newOffice.id;
      user.role = "office_owner";
      db.save('users', user, 'upsert');
    }
    return res.status(201).json({
      message: "\u062F\u0641\u062A\u0631 \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F.",
      office: newOffice
    });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627 \u062F\u0631 \u062B\u0628\u062A \u062F\u0641\u062A\u0631." });
  }
});
router.put("/:id", requireOfficeOwnerOrAdmin, (req, res) => {
  try {
    const index = db.offices.findIndex((o) => o.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: "دفتر یافت نشد." });
    }
    const current = db.offices[index];
    if (req.user.role !== 'admin' && req.user.officeId !== current.id && current.ownerId !== req.user.id) {
      return res.status(403).json({ message: "شما فقط مجاز به ویرایش مشخصات دفتر خود هستید." });
    }
    const updated = {
      ...current,
      ...req.body
    };
    db.offices[index] = updated;
    db.save('offices', updated, 'upsert');
    return res.json({ message: "پروفایل دفتر با موفقیت بروزرسانی شد.", office: updated });
  } catch (error) {
    return res.status(500).json({ message: "خطا در ویرایش اطلاعات دفتر." });
  }
});
router.put("/:id/status", requireAdmin, (req, res) => {
  try {
    const { isApproved } = req.body;
    const office = db.offices.find((o) => o.id === req.params.id);
    if (!office) {
      return res.status(404).json({ message: "دفتر یافت نشد." });
    }
    office.isApproved = Boolean(isApproved);
    db.save('offices', office, 'upsert');
    return res.json({
      message: isApproved ? "دفتر با موفقیت تایید شد." : "وضعیت دفتر غیرفعال شد.",
      office
    });
  } catch (error) {
    return res.status(500).json({ message: "خطا در تغییر وضعیت تایید دفتر." });
  }
});
var stdin_default = router;
export {
  stdin_default as default
};
