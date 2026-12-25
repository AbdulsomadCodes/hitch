export type Recipient = {
  name: string;
  handle: string;
  initials: string;
  bg: string;
  text: string;
};

// Replace with your contacts API.
export const hitchUsers: Recipient[] = [
  { name: "Tunde Salako", handle: "@tunde.salako", initials: "TA", bg: "#B5F93E", text: "#030805" },
  { name: "Chioma Eze", handle: "@chioma.eze", initials: "CE", bg: "#38BDF8", text: "#FFFFFF" },
  { name: "Emeka Okonkwo", handle: "@emeka.o", initials: "EO", bg: "#EDE9FE", text: "#6D28D9" },
  { name: "Fatima Bello", handle: "@fatimab", initials: "FA", bg: "#FFE4DC", text: "#C2410C" },
];

export const banks = ["Access Bank", "GTBank", "First Bank", "Zenith Bank"];