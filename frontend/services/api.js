import { FALLBACK_PROPERTIES, FALLBACK_OFFICES, FALLBACK_USERS } from "./fallbackData";
const API_BASE = "/api";
async function fetchJson(endpoint, options) {
  const token = localStorage.getItem("amlak_token");
  const headers = {
    "Content-Type": "application/json",
    ...options?.headers
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "\u062E\u0637\u0627\u06CC\u06CC \u062F\u0631 \u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0631\u062E \u062F\u0627\u062F\u0647 \u0627\u0633\u062A.");
  }
  return data;
}
const apiService = {
  // Auth APIs
  login: (credentials) => fetchJson("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  }),
  register: (data) => fetchJson("/auth/register", {
    method: "POST",
    body: JSON.stringify(data)
  }),
  demoLogin: (role) => fetchJson("/auth/demo-login", {
    method: "POST",
    body: JSON.stringify({ role })
  }).catch(() => {
    const user = FALLBACK_USERS.find((u) => u.role === role) || FALLBACK_USERS[2];
    return { message: "Demo login successful", token: "mock-token-" + role, user };
  }),
  getMe: () => fetchJson("/auth/me"),
  // Property APIs
  getProperties: async (filters) => {
    try {
      const params = new URLSearchParams();
      if (filters) {
        Object.entries(filters).forEach(([key, val]) => {
          if (val !== void 0 && val !== "" && val !== null) {
            params.append(key, String(val));
          }
        });
      }
      const query = params.toString() ? `?${params.toString()}` : "";
      return await fetchJson(`/properties${query}`);
    } catch {
      let props = [...FALLBACK_PROPERTIES];
      if (filters?.propertyType && filters.propertyType !== "all") {
        props = props.filter((p) => p.propertyType === filters.propertyType);
      }
      if (filters?.purpose && filters.purpose !== "all") {
        props = props.filter((p) => p.purpose === filters.purpose);
      }
      if (filters?.district && filters.district !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") {
        props = props.filter((p) => p.district === filters.district);
      }
      return { total: props.length, properties: props };
    }
  },
  getPropertyById: async (id) => {
    try {
      return await fetchJson(
        `/properties/${id}`
      );
    } catch {
      const prop = FALLBACK_PROPERTIES.find((p) => p.id === id) || FALLBACK_PROPERTIES[0];
      const office = FALLBACK_OFFICES.find((o) => o.id === prop.officeId) || FALLBACK_OFFICES[0];
      const similar = FALLBACK_PROPERTIES.filter((p) => p.id !== prop.id).slice(0, 3);
      return {
        property: {
          ...prop,
          officeAddress: office.fullAddress,
          officeTelegram: office.telegram,
          officeInstagram: office.instagram
        },
        similar
      };
    }
  },
  createProperty: (data) => fetchJson("/properties", {
    method: "POST",
    body: JSON.stringify(data)
  }),
  updateProperty: (id, data) => fetchJson(`/properties/${id}`, {
    method: "PUT",
    body: JSON.stringify(data)
  }),
  deleteProperty: (id) => fetchJson(`/properties/${id}`, {
    method: "DELETE"
  }),
  // Office APIs
  getOffices: async (params) => {
    try {
      const searchParams = new URLSearchParams();
      if (params?.district) searchParams.append("district", params.district);
      if (params?.search) searchParams.append("search", params.search);
      if (params?.status) searchParams.append("status", params.status);
      const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
      return await fetchJson(`/offices${query}`);
    } catch {
      let offices = [...FALLBACK_OFFICES];
      if (params?.status === "approved") {
        offices = offices.filter((o) => o.isApproved);
      }
      if (params?.district && params.district !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") {
        offices = offices.filter((o) => o.district === params.district);
      }
      return offices;
    }
  },
  getOfficeById: async (id) => {
    try {
      return await fetchJson(`/offices/${id}`);
    } catch {
      const office = FALLBACK_OFFICES.find((o) => o.id === id) || FALLBACK_OFFICES[0];
      const properties = FALLBACK_PROPERTIES.filter((p) => p.officeId === office.id);
      return { office, properties };
    }
  },
  registerOffice: (data) => fetchJson("/offices", {
    method: "POST",
    body: JSON.stringify(data)
  }),
  updateOffice: (id, data) => fetchJson(`/offices/${id}`, {
    method: "PUT",
    body: JSON.stringify(data)
  }),
  approveOffice: (id, isApproved) => fetchJson(`/offices/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ isApproved })
  }),
  // Inquiry APIs
  sendInquiry: (data) => fetchJson("/inquiries", {
    method: "POST",
    body: JSON.stringify(data)
  }),
  getOfficeInquiries: (officeId) => fetchJson(`/inquiries/office/${officeId}`),
  updateInquiryStatus: (id, status) => fetchJson(`/inquiries/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status })
  }),
  // Admin APIs
  getAdminStats: () => fetchJson("/admin/stats"),
  getAdminUsers: () => fetchJson("/admin/users"),
  toggleBlockUser: (id) => fetchJson(`/admin/users/${id}/block`, {
    method: "PUT"
  }),
  // Upload Presets
  getUploadPresets: () => fetchJson("/upload/presets"),
  // Database status
  getDbStatus: () => fetchJson("/db/status"),
  connectMongo: (uri) => fetchJson("/db/connect", {
    method: "POST",
    body: JSON.stringify({ uri })
  })
};
export {
  apiService
};
