import { Router } from "express";
import { db } from "../db.js";
import { requireOfficeOwnerOrAdmin } from "../middleware/auth.js";
const router = Router();
router.get("/", (req, res) => {
  try {
    const {
      district,
      propertyType,
      purpose,
      minPrice,
      maxPrice,
      minArea,
      maxArea,
      rooms,
      officeId,
      searchQuery,
      sortBy,
      featuredOnly
    } = req.query;
    let list = [...db.properties];
    if (officeId) {
      list = list.filter((p) => p.officeId === String(officeId));
    }
    if (district && district !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") {
      list = list.filter((p) => p.district === String(district));
    }
    if (propertyType && propertyType !== "all") {
      list = list.filter((p) => p.propertyType === String(propertyType));
    }
    if (purpose && purpose !== "all") {
      list = list.filter((p) => p.purpose === String(purpose));
    }
    if (featuredOnly === "true") {
      list = list.filter((p) => p.isFeatured);
    }
    if (minPrice) {
      list = list.filter((p) => p.priceUSD >= Number(minPrice));
    }
    if (maxPrice) {
      list = list.filter((p) => p.priceUSD <= Number(maxPrice));
    }
    if (minArea) {
      list = list.filter((p) => p.areaSqm >= Number(minArea));
    }
    if (maxArea) {
      list = list.filter((p) => p.areaSqm <= Number(maxArea));
    }
    if (rooms && Number(rooms) > 0) {
      list = list.filter((p) => p.rooms >= Number(rooms));
    }
    if (searchQuery) {
      const q = String(searchQuery).toLowerCase();
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.fullAddress.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.district.toLowerCase().includes(q)
      );
    }
    if (sortBy === "oldest") {
      list.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else if (sortBy === "price_asc") {
      list.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.priceUSD - a.priceUSD);
    } else if (sortBy === "area_desc") {
      list.sort((a, b) => b.areaSqm - a.areaSqm);
    } else {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    const enrichedList = list.map((property) => {
      const office = db.offices.find((o) => o.id === property.officeId);
      return {
        ...property,
        officeName: office?.officeName || "\u062F\u0641\u062A\u0631 \u0627\u0645\u0644\u0627\u06A9",
        officePhone: office?.phone || property.contactPhone,
        officeWhatsapp: office?.whatsapp || property.contactPhone,
        officeLogo: office?.logoUrl,
        officeIsApproved: office?.isApproved ?? true
      };
    });
    return res.json({
      total: enrichedList.length,
      properties: enrichedList
    });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0645\u0644\u0627\u06A9." });
  }
});
router.get("/:id", (req, res) => {
  try {
    const property = db.properties.find((p) => p.id === req.params.id);
    if (!property) {
      return res.status(404).json({ message: "\u062C\u0627\u06CC\u062F\u0627\u062F \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F." });
    }
    property.viewsCount = (property.viewsCount || 0) + 1;
    db.save('properties', property, 'upsert');
    const office = db.offices.find((o) => o.id === property.officeId);
    const similar = db.properties.filter(
      (p) => p.id !== property.id && (p.district === property.district || p.propertyType === property.propertyType)
    ).slice(0, 3);
    return res.json({
      property: {
        ...property,
        officeName: office?.officeName || "\u062F\u0641\u062A\u0631 \u0627\u0645\u0644\u0627\u06A9",
        officePhone: office?.phone || property.contactPhone,
        officeWhatsapp: office?.whatsapp || property.contactPhone,
        officeTelegram: office?.telegram,
        officeInstagram: office?.instagram,
        officeLogo: office?.logoUrl,
        officeAddress: office?.fullAddress,
        officeIsApproved: office?.isApproved ?? true
      },
      similar
    });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u062C\u0627\u06CC\u062F\u0627\u062F." });
  }
});
router.post("/", requireOfficeOwnerOrAdmin, (req, res) => {
  try {
    const {
      officeId,
      title,
      propertyType,
      purpose,
      priceUSD,
      priceAFN,
      areaSqm,
      areaUnit,
      rooms,
      floor,
      totalFloors,
      district,
      fullAddress,
      description,
      condition,
      images,
      contactPhone,
      isFeatured
    } = req.body;
    if (!title || !propertyType || !purpose || !priceUSD || !district || !fullAddress) {
      return res.status(400).json({ message: "لطفاً تمامی فیلدهای ضروری ملک را تکمیل کنید." });
    }
    const resolvedOfficeId = req.user.role === 'admin' ? (officeId || 'off-1') : (req.user.officeId || officeId || 'off-1');
    const usdVal = Number(priceUSD);
    const afnVal = priceAFN ? Number(priceAFN) : usdVal * 70;
    const newProp = {
      id: "prop-" + Date.now(),
      officeId: resolvedOfficeId,
      title,
      propertyType,
      purpose,
      priceUSD: usdVal,
      priceAFN: afnVal,
      areaSqm: Number(areaSqm) || 100,
      areaUnit: areaUnit || "sqm",
      rooms: Number(rooms) || 0,
      floor: floor ? Number(floor) : void 0,
      totalFloors: totalFloors ? Number(totalFloors) : void 0,
      district,
      fullAddress,
      description: description || "مشخصات ملک ثبت‌شده در هرات.",
      condition: condition || "در حد نو (کم‌کارکرد)",
      status: "available",
      isFeatured: Boolean(isFeatured),
      images: Array.isArray(images) && images.length > 0 ? images : ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"],
      contactPhone: contactPhone || req.user.phone || "0799112233",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewsCount: 1
    };
    db.properties.unshift(newProp);
    db.save('properties', newProp, 'upsert');
    return res.status(201).json({
      message: "جایداد شما با موفقیت ثبت و منتشر گردید.",
      property: newProp
    });
  } catch (error) {
    return res.status(500).json({ message: "خطای سرور در ثبت ملک." });
  }
});
router.put("/:id", requireOfficeOwnerOrAdmin, (req, res) => {
  try {
    const index = db.properties.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: "ملک یافت نشد." });
    }
    const current = db.properties[index];
    if (req.user.role !== 'admin' && req.user.officeId && current.officeId !== req.user.officeId) {
      return res.status(403).json({ message: "شما فقط مجاز به ویرایش املاک دفتر خود هستید." });
    }
    const updatedProp = {
      ...current,
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    db.properties[index] = updatedProp;
    db.save('properties', updatedProp, 'upsert');
    return res.json({
      message: "اطلاعات ملک با موفقیت ویرایش شد.",
      property: updatedProp
    });
  } catch (error) {
    return res.status(500).json({ message: "خطا در ویرایش ملک." });
  }
});
router.delete("/:id", requireOfficeOwnerOrAdmin, (req, res) => {
  try {
    const index = db.properties.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: "ملک یافت نشد." });
    }
    const current = db.properties[index];
    if (req.user.role !== 'admin' && req.user.officeId && current.officeId !== req.user.officeId) {
      return res.status(403).json({ message: "شما فقط مجاز به حذف املاک دفتر خود هستید." });
    }
    const [deleted] = db.properties.splice(index, 1);
    db.save('properties', deleted || { id: req.params.id }, 'delete');
    return res.json({ message: "ملک با موفقیت حذف گردید." });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627 \u062F\u0631 \u062D\u0630\u0641 \u0645\u0644\u06A9." });
  }
});
var stdin_default = router;
export {
  stdin_default as default
};
