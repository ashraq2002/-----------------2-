import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
const PROPERTY_IMAGE_PRESETS = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80"
];
router.post("/", requireAuth, (req, res) => {
  try {
    const { imageData } = req.body;
    if (!imageData) {
      const randomPreset = PROPERTY_IMAGE_PRESETS[Math.floor(Math.random() * PROPERTY_IMAGE_PRESETS.length)];
      return res.json({ url: randomPreset });
    }
    return res.json({ url: imageData });
  } catch (error) {
    return res.status(500).json({ message: "\u062E\u0637\u0627 \u062F\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u062A\u0635\u0648\u06CC\u0631." });
  }
});
router.get("/presets", (req, res) => {
  return res.json({ presets: PROPERTY_IMAGE_PRESETS });
});
var stdin_default = router;
export {
  stdin_default as default
};
