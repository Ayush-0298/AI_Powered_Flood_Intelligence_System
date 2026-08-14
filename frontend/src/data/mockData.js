export const floodRisk = {
  location: "Sample Location",
  latitude: 23.2599,
  longitude: 77.4126,
  probability: 0.84,
  riskLevel: "HIGH",
  confidence: "MEDIUM",
  rainfall: 120,
  riverLevel: 5.8,
  updatedAt: "10 minutes ago",
};

export const shelters = [
  {
    id: "SH-001",
    name: "Community Shelter A",
    latitude: 23.261,
    longitude: 77.415,
    capacity: 200,
    availableCapacity: 54,
    medicalSupport: true,
    foodAvailable: true,
    waterAvailable: true,
  },
  {
    id: "SH-002",
    name: "Community Shelter B",
    latitude: 23.265,
    longitude: 77.418,
    capacity: 100,
    availableCapacity: 28,
    medicalSupport: false,
    foodAvailable: true,
    waterAvailable: true,
  },
];

export const floodReports = [
  {
    id: "RPT-001",
    latitude: 23.2601,
    longitude: 77.413,
    severity: "HIGH",
    verified: true,
    confidence: 0.91,
    description: "Water has entered the road.",
  },
  {
    id: "RPT-002",
    latitude: 23.264,
    longitude: 77.417,
    severity: "MODERATE",
    verified: true,
    confidence: 0.87,
    description: "Waterlogging reported near residential area.",
  },
];