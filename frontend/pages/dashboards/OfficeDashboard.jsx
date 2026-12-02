import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { apiService } from "../../services/api";
import {
  HERAT_DISTRICTS,
  PROPERTY_TYPES,
  PROPERTY_PURPOSES,
  PROPERTY_CONDITIONS
} from "../../i18n/dari";
import {
  Building2,
  PlusCircle,
  Eye,
  MessageSquare,
  Trash2,
  Edit,
  Upload,
  X,
  MessageCircle,
  Search,
  ExternalLink,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
  Camera,
  Layers,
  DollarSign
} from "lucide-react";

export const OfficeDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [office, setOffice] = useState(null);
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("listings");

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [purposeFilter, setPurposeFilter] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPropId, setEditingPropId] = useState(null);
  const [title, setTitle] = useState("");
  const [propertyType, setPropertyType] = useState("house");
  const [purpose, setPurpose] = useState("sale");
  const [priceUSD, setPriceUSD] = useState("");
  const [priceAFN, setPriceAFN] = useState("");
  const [areaSqm, setAreaSqm] = useState("");
  const [areaUnit, setAreaUnit] = useState("sqm");
  const [rooms, setRooms] = useState(3);
  const [floor, setFloor] = useState("");
  const [district, setDistrict] = useState(HERAT_DISTRICTS[1]);
  const [fullAddress, setFullAddress] = useState("");
  const [condition, setCondition] = useState(PROPERTY_CONDITIONS[0]);
  const [description, setDescription] = useState("");
  const [contactPhone, setContactPhone] = useState(user?.phone || "");
  const [images, setImages] = useState([]);
  const [submittingProp, setSubmittingProp] = useState(false);

  // Office Profile Edit State
  const [officeName, setOfficeName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [officePhone, setOfficePhone] = useState("");
  const [officeWhatsapp, setOfficeWhatsapp] = useState("");
  const [officeTelegram, setOfficeTelegram] = useState("");
  const [officeDistrict, setOfficeDistrict] = useState(HERAT_DISTRICTS[1]);
  const [officeAddress, setOfficeAddress] = useState("");
  const [officeDesc, setOfficeDesc] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const loadOfficeData = async () => {
    setLoading(true);
    try {
      const officesList = await apiService.getOffices({ status: "all" });
      let myOffice = officesList.find((o) => o.ownerId === user?.id || o.id === user?.officeId);
      if (!myOffice && officesList.length > 0) {
        myOffice = officesList[0];
      }
      if (myOffice) {
        setOffice(myOffice);
        setOfficeName(myOffice.officeName || "");
        setOwnerName(myOffice.ownerName || "");
        setOfficePhone(myOffice.phone || "");
        setOfficeWhatsapp(myOffice.whatsapp || myOffice.phone || "");
        setOfficeTelegram(myOffice.telegram || "");
        setOfficeDistrict(myOffice.district || HERAT_DISTRICTS[1]);
        setOfficeAddress(myOffice.fullAddress || "");
        setOfficeDesc(myOffice.description || "");

        const [propsRes, inqRes] = await Promise.all([
          apiService.getProperties({ officeId: myOffice.id }),
          apiService.getOfficeInquiries(myOffice.id)
        ]);
        setProperties(propsRes?.properties || []);
        setInquiries(inqRes || []);
      }
    } catch (err) {
      console.error("Failed to load dashboard data", err);
      showToast("خطا در بارگیری اطلاعات دفتر.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOfficeData();
  }, [user]);

  const handleImageAdd = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const image = new Image();
        image.onload = () => {
          const maxDim = 1200;
          let width = image.width;
          let height = image.height;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(image, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", 0.82);
          setImages((prev) => [...prev, compressed]);
          showToast("تصویر با موفقیت ضمیمه و بهینه‌سازی شد.", "success");
        };
        image.src = readerEvent.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setEditingPropId(null);
    setTitle("");
    setPropertyType("house");
    setPurpose("sale");
    setPriceUSD("");
    setPriceAFN("");
    setAreaSqm("");
    setAreaUnit("sqm");
    setRooms(3);
    setFloor("");
    setDistrict(HERAT_DISTRICTS[1]);
    setFullAddress("");
    setCondition(PROPERTY_CONDITIONS[0]);
    setDescription("");
    setContactPhone(office?.phone || user?.phone || "");
    setImages([]);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prop) => {
    setEditingPropId(prop.id);
    setTitle(prop.title || "");
    setPropertyType(prop.propertyType || "house");
    setPurpose(prop.purpose || "sale");
    setPriceUSD(prop.priceUSD || "");
    setPriceAFN(prop.priceAFN || "");
    setAreaSqm(prop.areaSqm || "");
    setAreaUnit(prop.areaUnit || "sqm");
    setRooms(prop.rooms || 3);
    setFloor(prop.floor || "");
    setDistrict(prop.district || HERAT_DISTRICTS[1]);
    setFullAddress(prop.fullAddress || "");
    setCondition(prop.condition || PROPERTY_CONDITIONS[0]);
    setDescription(prop.description || "");
    setContactPhone(prop.contactPhone || office?.phone || "");
    setImages(prop.images || []);
    setIsModalOpen(true);
  };

  const handlePropertySubmit = async (e) => {
    e.preventDefault();
    if (!title || !priceUSD || !district || !fullAddress) {
      showToast("لطفاً عنوان، قیمت، ناحیه و آدرس جایداد را وارد کنید.", "error");
      return;
    }
    setSubmittingProp(true);
    try {
      const payload = {
        officeId: office?.id || "off-1",
        title,
        propertyType,
        purpose,
        priceUSD: Number(priceUSD),
        priceAFN: priceAFN ? Number(priceAFN) : Number(priceUSD) * 70,
        areaSqm: Number(areaSqm) || 100,
        areaUnit,
        rooms: Number(rooms) || 0,
        floor: floor ? Number(floor) : undefined,
        district,
        fullAddress,
        condition,
        description,
        contactPhone: contactPhone || office?.phone || "0799112233",
        images: images.length > 0 ? images : [
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
        ]
      };
      if (editingPropId) {
        await apiService.updateProperty(editingPropId, payload);
        showToast("اطلاعات جایداد با موفقیت ویرایش شد.", "success");
      } else {
        await apiService.createProperty(payload);
        showToast("جایداد جدید با موفقیت منتشر گردید.", "success");
      }
      setIsModalOpen(false);
      resetForm();
      loadOfficeData();
    } catch (err) {
      showToast(err.message || "خطا در ثبت جایداد.", "error");
    } finally {
      setSubmittingProp(false);
    }
  };

  const handleStatusChange = async (propId, status) => {
    try {
      await apiService.updateProperty(propId, { status });
      showToast("وضعیت معامله ملک بروزرسانی شد.", "success");
      loadOfficeData();
    } catch (err) {
      showToast("خطا در تغییر وضعیت ملک.", "error");
    }
  };

  const handleDeleteProperty = async (propId) => {
    if (!window.confirm("آیا از حذف این جایداد اطمینان کامل دارید؟")) return;
    try {
      await apiService.deleteProperty(propId);
      showToast("جایداد با موفقیت حذف گردید.", "info");
      loadOfficeData();
    } catch (err) {
      showToast("خطا در حذف ملک.", "error");
    }
  };

  const handleInquiryStatus = async (inqId, status) => {
    try {
      await apiService.updateInquiryStatus(inqId, status);
      showToast("وضعیت پیام بروزرسانی گردید.", "success");
      loadOfficeData();
    } catch (err) {
      showToast("خطا در تغییر وضعیت استعلام.", "error");
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!office) return;
    setSavingProfile(true);
    try {
      await apiService.updateOffice(office.id, {
        officeName,
        ownerName,
        phone: officePhone,
        whatsapp: officeWhatsapp,
        telegram: officeTelegram,
        district: officeDistrict,
        fullAddress: officeAddress,
        description: officeDesc
      });
      showToast("مشخصات دفتر با موفقیت بروزرسانی شد.", "success");
      loadOfficeData();
    } catch (err) {
      showToast("خطا در ویرایش اطلاعات دفتر.", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchPurpose = purposeFilter === "all" || p.purpose === purposeFilter;
      if (!matchPurpose) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        p.title?.toLowerCase().includes(q) ||
        p.district?.toLowerCase().includes(q) ||
        p.fullAddress?.toLowerCase().includes(q)
      );
    });
  }, [properties, purposeFilter, searchQuery]);

  const totalViews = useMemo(() => {
    return properties.reduce((acc, p) => acc + (p.viewsCount || 0), 0);
  }, [properties]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-stone-500 text-sm font-medium">در حال بارگیری پنل مدیریت دفتر رهنمای معاملات...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. Executive Office Banner */}
      <header className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <img
            src={office?.logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=80"}
            alt={office?.officeName}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-16 h-16 rounded-2xl object-cover border border-stone-200 shrink-0"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-stone-900">
                {office?.officeName || "دفتر رهنمای معاملات"}
              </h1>
              {office?.isApproved ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  جواز تاییدشده رسمی
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                  در انتظار تایید مدیریت
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500">
              <span>مدیر: {office?.ownerName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono" dir="ltr">{office?.phone}</span>
              <span aria-hidden="true">·</span>
              <span>{office?.district}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="self-start md:self-auto px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl text-xs transition shadow-xs flex items-center gap-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4 text-amber-400" />
          <span>ثبت جایداد جدید در هرات</span>
        </button>
      </header>

      {/* 2. Key Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">جایدادهای فعال دفتر</span>
            <Building2 className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{properties.length}</div>
          <p className="text-[11px] text-stone-500">فایل‌های منتشرشده در سراسر هرات</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">مجموع بازدید خریداران</span>
            <Eye className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{totalViews}</div>
          <p className="text-[11px] text-stone-500">مشاهده آگهی‌های شما توسط کاربران</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">پیام‌ها و لیدهای دریافتی</span>
            <MessageSquare className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{inquiries.length}</div>
          <p className="text-[11px] text-stone-500">درخواست‌های بازدید و خرید</p>
        </div>
      </section>

      {/* 3. Tabbed Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="بخش‌های داشبورد دفتر" className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80">
          <button
            onClick={() => { setActiveTab("listings"); setSearchQuery(""); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "listings" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            فایل‌های املاک ({properties.length})
          </button>

          <button
            onClick={() => { setActiveTab("inquiries"); setSearchQuery(""); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "inquiries" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            پیام‌های خریداران ({inquiries.length})
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "profile" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            مشخصات و پروفایل دفتر
          </button>
        </nav>

        {activeTab === "listings" && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl text-xs">
              {[
                { id: "all", label: "همه" },
                { id: "sale", label: "فروشی" },
                { id: "rent", label: "کرایی" },
                { id: "mortgage", label: "گروی" }
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPurposeFilter(p.id)}
                  className={`px-2.5 py-1 rounded-lg font-medium transition ${
                    purposeFilter === p.id ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="جستجو در املاک..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-8 pl-3 py-1.5 text-xs bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 placeholder:text-stone-400"
              />
            </div>
          </div>
        )}
      </div>

      {/* Tab 1: Listings Table / Grid */}
      {activeTab === "listings" && (
        <div className="space-y-4">
          {filteredProperties.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200/90 p-12 text-center space-y-3">
              <Building2 className="w-8 h-8 text-stone-400 mx-auto" />
              <h3 className="text-sm font-bold text-stone-900">هیچ جایدادی ثبت نشده است</h3>
              <p className="text-xs text-stone-500">برای شروع معرفی فایل‌های مسکن دفتر خود، روی دکمه زیر کلیک کنید.</p>
              <button
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition"
              >
                <PlusCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>ثبت اولین جایداد</span>
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-stone-50 text-stone-600 border-b border-stone-200">
                    <tr>
                      <th className="p-4 font-semibold">عنوان و مشخصات ملک</th>
                      <th className="p-4 font-semibold">معامله</th>
                      <th className="p-4 font-semibold">قیمت</th>
                      <th className="p-4 font-semibold">ناحیه</th>
                      <th className="p-4 font-semibold">وضعیت معامله</th>
                      <th className="p-4 font-semibold text-center">اقدام</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-medium">
                    {filteredProperties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-stone-50/80 transition">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={prop.images?.[0] || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=200&q=80"}
                              alt={prop.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              decoding="async"
                              className="w-12 h-10 rounded-lg object-cover border border-stone-200 shrink-0"
                            />
                            <div>
                              <div className="font-bold text-stone-900 line-clamp-1">{prop.title}</div>
                              <div className="text-[11px] text-stone-500 flex items-center gap-2 mt-0.5">
                                <span>{prop.areaSqm} {prop.areaUnit === "biswah" ? "بسوه" : prop.areaUnit === "jareeb" ? "جریب" : "متر مربع"}</span>
                                {prop.rooms > 0 && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{prop.rooms} اتاق</span>
                                  </>
                                )}
                                <span aria-hidden="true">·</span>
                                <span>{prop.viewsCount || 0} بازدید</span>
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md font-semibold text-[11px]">
                            {prop.purpose === "sale" ? "فروشی" : prop.purpose === "rent" ? "کرایی" : "گروی/رهن"}
                          </span>
                        </td>

                        <td className="p-4 font-bold text-stone-900 font-mono tabular-nums" dir="ltr">
                          ${(prop.priceUSD || 0).toLocaleString()}
                        </td>

                        <td className="p-4 text-stone-600">{prop.district}</td>

                        <td className="p-4">
                          <select
                            value={prop.status || "available"}
                            onChange={(e) => handleStatusChange(prop.id, e.target.value)}
                            className="px-2 py-1 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-stone-900"
                          >
                            <option value="available">موجود برای معامله</option>
                            <option value="reserved">رزرو شده</option>
                            <option value="sold">فروخته شد</option>
                            <option value="rented">به کرایه داده شد</option>
                          </select>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <Link
                              to={`/properties/${prop.id}`}
                              className="p-1.5 text-stone-500 hover:text-stone-900 border border-stone-200 rounded-lg hover:bg-stone-50 transition"
                              title="مشاهده در سایت"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleOpenEditModal(prop)}
                              className="p-1.5 text-stone-500 hover:text-stone-900 border border-stone-200 rounded-lg hover:bg-stone-50 transition"
                              title="ویرایش ملک"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProperty(prop.id)}
                              className="p-1.5 text-stone-500 hover:text-rose-700 border border-stone-200 rounded-lg hover:bg-rose-50 transition"
                              title="حذف ملک"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Inquiries / Leads */}
      {activeTab === "inquiries" && (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200/90 p-12 text-center space-y-2">
              <MessageSquare className="w-8 h-8 text-stone-400 mx-auto" />
              <h3 className="text-sm font-bold text-stone-900">صندوق استعلام‌ها خالی است</h3>
              <p className="text-xs text-stone-500">هر زمان مشتری پیامی برای فایل‌های شما ارسال کند، در اینجا نمایش داده می‌شود.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inquiries.map((inq) => (
                <div key={inq.id} className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">{inq.senderName}</h4>
                      <div className="text-xs text-stone-500 font-mono mt-0.5" dir="ltr">{inq.senderPhone}</div>
                    </div>
                    <span className="text-[11px] text-stone-400 font-mono">
                      {new Date(inq.createdAt).toLocaleDateString("fa-AF")}
                    </span>
                  </div>

                  <p className="text-xs text-stone-700 bg-stone-50 p-3 rounded-xl leading-relaxed">
                    {inq.message}
                  </p>

                  <div className="text-[11px] text-stone-500">
                    <span>مربوط به ملک: </span>
                    <span className="font-semibold text-stone-800">{inq.propertyTitle}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                    <select
                      value={inq.status || "pending"}
                      onChange={(e) => handleInquiryStatus(inq.id, e.target.value)}
                      className="px-2 py-1 bg-stone-50 border border-stone-200 rounded-lg text-xs font-semibold focus:outline-none"
                    >
                      <option value="pending">در انتظار پاسخ</option>
                      <option value="contacted">تماس برقرار شد</option>
                      <option value="closed">پایان یافته</option>
                    </select>

                    <a
                      href={`https://wa.me/${inq.senderPhone}?text=${encodeURIComponent(
                        `سلام محترم ${inq.senderName}، در مورد پیام شما در املاک هرات تماس می‌گیرم.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>پاسخ در واتساپ</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Office Settings Form */}
      {activeTab === "profile" && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/90 shadow-xs max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-stone-900">تنظیمات و مشخصات دفتر معاملاتی</h2>
            <p className="text-xs text-stone-500 mt-1">این اطلاعات در صفحه عمومی دفتر به متقاضیان و خریداران مسکن نمایش داده می‌شود.</p>
          </div>

          <form onSubmit={handleProfileUpdate} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-stone-700">نام دفتر رهنمای معاملات *</label>
              <input
                type="text"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                required
                className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">نام صاحب امتیاز / مدیر *</label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">شماره تماس دفتر *</label>
                <input
                  type="text"
                  value={officePhone}
                  onChange={(e) => setOfficePhone(e.target.value)}
                  required
                  dir="ltr"
                  className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">شماره واتساپ</label>
                <input
                  type="text"
                  value={officeWhatsapp}
                  onChange={(e) => setOfficeWhatsapp(e.target.value)}
                  dir="ltr"
                  className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">آیدی تلگرام (اختیاری)</label>
                <input
                  type="text"
                  placeholder="@office_amlak"
                  value={officeTelegram}
                  onChange={(e) => setOfficeTelegram(e.target.value)}
                  dir="ltr"
                  className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-stone-700">ناحیه در شهر هرات *</label>
              <select
                value={officeDistrict}
                onChange={(e) => setOfficeDistrict(e.target.value)}
                className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
              >
                {HERAT_DISTRICTS.slice(1).map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-stone-700">آدرس دقیق دفتر در هرات *</label>
              <input
                type="text"
                value={officeAddress}
                onChange={(e) => setOfficeAddress(e.target.value)}
                required
                className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-stone-700">معرفی و سوابق فعالیت دفتر</label>
              <textarea
                value={officeDesc}
                onChange={(e) => setOfficeDesc(e.target.value)}
                rows={3}
                className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white font-semibold rounded-xl text-xs transition shadow-xs"
            >
              {savingProfile ? "در حال ذخیره‌سازی..." : "ذخیره تغییرات دفتر"}
            </button>
          </form>
        </div>
      )}

      {/* Property Creation / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <h3 className="font-black text-stone-900 text-lg">
                  {editingPropId ? "ویرایش مشخصات جایداد" : "ثبت جایداد جدید در هرات"}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">مشخصات دقیق را جهت اعتماد خریداران و افزایش تماس‌ها وارد کنید.</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-stone-400 hover:text-stone-800 rounded-lg hover:bg-stone-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePropertySubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">عنوان ملک *</label>
                <input
                  type="text"
                  placeholder="مثلا: حویلی دوطبقه مدرن ۲۵۰ متر مربع در شهر نو هرات"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">نوع جایداد *</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                  >
                    {PROPERTY_TYPES.slice(1).map((t) => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">نوع معامله *</label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                  >
                    {PROPERTY_PURPOSES.slice(1).map((p) => (
                      <option key={p.id} value={p.id}>{p.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">قیمت به دالر ($) *</label>
                  <input
                    type="number"
                    placeholder="85000"
                    value={priceUSD}
                    onChange={(e) => {
                      const val = e.target.value ? Number(e.target.value) : "";
                      setPriceUSD(val);
                      if (typeof val === "number") setPriceAFN(val * 70);
                    }}
                    required
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">معادل افغانی (تقریبی نرخ ۷۰)</label>
                  <input
                    type="number"
                    placeholder="5950000"
                    value={priceAFN}
                    onChange={(e) => setPriceAFN(e.target.value ? Number(e.target.value) : "")}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">متراژ مساحت *</label>
                  <input
                    type="number"
                    placeholder="250"
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(e.target.value ? Number(e.target.value) : "")}
                    required
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">واحد مساحت</label>
                  <select
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                  >
                    <option value="sqm">متر مربع</option>
                    <option value="biswah">بسوه</option>
                    <option value="jareeb">جریب</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">تعداد اتاق خواب</label>
                  <input
                    type="number"
                    placeholder="4"
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value ? Number(e.target.value) : "")}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700">ناحیه در هرات *</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                  >
                    {HERAT_DISTRICTS.slice(1).map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">آدرس دقیق جایداد در هرات *</label>
                <input
                  type="text"
                  placeholder="هرات، شهر نو، خیابان سوم، نزدیک به لیسه گوهرشاد"
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                />
              </div>

              {/* Photo Upload Section */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="font-bold text-stone-700">تصاویر آگهی ملک</label>
                <div className="flex items-center gap-3 overflow-x-auto py-1">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-stone-200">
                      <img src={img} alt="تصویر ملک" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setImages(images.filter((_, i) => i !== idx))}
                        className="absolute top-0 right-0 bg-stone-900/80 hover:bg-rose-600 text-white p-1 rounded-bl-lg transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <label className="w-16 h-16 rounded-xl bg-stone-50 hover:bg-stone-100 text-stone-600 flex flex-col items-center justify-center cursor-pointer border border-dashed border-stone-300 shrink-0 transition">
                    <Upload className="w-4 h-4 text-stone-500" />
                    <span className="text-[10px] font-semibold mt-1">افزودن</span>
                    <input type="file" accept="image/*" onChange={handleImageAdd} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-stone-700">توضیحات و مشخصات تکمیلی</label>
                <textarea
                  placeholder="درباره قباله شرعی، سیستم آب و برق، لفت، پارکینگ، کیفیت گچ‌بری و نقاشی..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900"
                />
              </div>

              <button
                type="submit"
                disabled={submittingProp}
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition shadow-xs"
              >
                {submittingProp ? "در حال ثبت ملک..." : editingPropId ? "ذخیره تغییرات جایداد" : "انتشار جایداد در پلتفرم املاک هرات"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
