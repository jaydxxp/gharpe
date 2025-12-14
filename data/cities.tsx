export interface City {
  name: string;
  enabled: boolean;
}

export const karnatakaCities: City[] = [
  { name: "Bangalore", enabled: true },
  { name: "Mysore", enabled: true },
  { name: "Mangalore", enabled: false },
  { name: "Hubli", enabled: false },
  { name: "Belgaum", enabled: false },
  { name: "Udupi", enabled: false },
  { name: "Davanagere", enabled: false },
  { name: "Shivamogga", enabled: false },
];
