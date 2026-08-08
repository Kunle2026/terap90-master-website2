export const CONTACT_DETAILS = {
  name: import.meta.env.VITE_TEAM_NAME || "Elevate (Gbérasokè) Wellness Centre",
  address: import.meta.env.VITE_TEAM_ADDRESS || "1st Floor, Freedom House, General Gas Busstop, Akobo, Ibadan, Nigeria",
  addressLines: [
    import.meta.env.VITE_TEAM_ADDRESS_LINE1 || "1st Floor, Freedom House,",
    import.meta.env.VITE_TEAM_ADDRESS_LINE2 || "General Gas Busstop, Akobo,",
    import.meta.env.VITE_TEAM_ADDRESS_LINE3 || "Ibadan, Nigeria"
  ],
  phone: import.meta.env.VITE_TEAM_PHONE || "+234 814 027 1230",
  whatsapp: import.meta.env.VITE_TEAM_WHATSAPP || "2348140271230",
  email: import.meta.env.VITE_TEAM_EMAIL || "winwithkunle@gmail.com",
  mapQuery: import.meta.env.VITE_TEAM_MAP_QUERY || "Freedom House, General Gas Busstop, Akobo, Ibadan"
};