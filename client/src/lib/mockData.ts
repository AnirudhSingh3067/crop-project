import { addDays, subDays, format } from "date-fns";

export interface SensorData {
  id: string;
  name: string;
  type: "ESP32" | "Raspberry Pi" | "Other";
  status: "online" | "offline";
  lastSeen: string;
  readings: {
    temperature: number;
    humidity: number;
    soilMoisture: number;
    lightIntensity: number;
    ndvi: number;
  };
}

export interface Alert {
  id: string;
  severity: "critical" | "warning" | "info";
  message: string;
  timestamp: string;
  read: boolean;
}

export interface HistoricalPoint {
  time: string;
  temperature: number;
  humidity: number;
  soilMoisture: number;
}

// Mock Sensors
export const MOCK_SENSORS: SensorData[] = [
  {
    id: "sns-001",
    name: "Field Node Alpha",
    type: "ESP32",
    status: "online",
    lastSeen: "Just now",
    readings: {
      temperature: 24.5,
      humidity: 62,
      soilMoisture: 45,
      lightIntensity: 850,
      ndvi: 0.72,
    },
  },
  {
    id: "sns-002",
    name: "Field Node Beta",
    type: "ESP32",
    status: "online",
    lastSeen: "2 mins ago",
    readings: {
      temperature: 25.1,
      humidity: 58,
      soilMoisture: 38,
      lightIntensity: 880,
      ndvi: 0.68,
    },
  },
  {
    id: "sns-003",
    name: "Greenhouse Ctrl",
    type: "ESP32",
    status: "offline",
    lastSeen: "2 hours ago",
    readings: {
      temperature: 22.0,
      humidity: 70,
      soilMoisture: 60,
      lightIntensity: 400,
      ndvi: 0.85,
    },
  },
];

// Mock Alerts
export const MOCK_ALERTS: Alert[] = [
  {
    id: "alt-1",
    severity: "critical",
    message: "Low Soil Moisture detected in Sector B",
    timestamp: format(new Date(), "HH:mm"),
    read: false,
  },
  {
    id: "alt-2",
    severity: "warning",
    message: "High Temperature warning (>30°C)",
    timestamp: format(subDays(new Date(), 1), "MMM dd, HH:mm"),
    read: true,
  },
  {
    id: "alt-3",
    severity: "info",
    message: "Daily Report generated successfully",
    timestamp: format(subDays(new Date(), 2), "MMM dd, HH:mm"),
    read: true,
  },
];

// Mock History Generator
export const generateHistory = (days = 7): HistoricalPoint[] => {
  const data: HistoricalPoint[] = [];
  for (let i = days; i >= 0; i--) {
    const date = subDays(new Date(), i);
    data.push({
      time: format(date, "MMM dd"),
      temperature: 20 + Math.random() * 10,
      humidity: 50 + Math.random() * 20,
      soilMoisture: 30 + Math.random() * 30,
    });
  }
  return data;
};

export const MOCK_HISTORY = generateHistory(14);
