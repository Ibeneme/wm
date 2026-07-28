import React, { createContext, useContext, useState, type ReactNode } from "react";

// 1. Define your color palettes
export const COLOR_PALETTES = {
  light: {
    background: "#F9FAFB",
    cardBg: "#FFFFFF",
    textPrimary: "#111827",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    // Waste management theme colors
    primary: "#16A34A", // Eco-green
    accent: "#0D9488", // Teal
    warning: "#F59E0B", // Amber (e.g. high bin levels)
    danger: "#EF4444", // Red (e.g. hazardous / overflow)
  },
  dark: {
    background: "#06130E", // Deep forest green / charcoal
    cardBg: "#0D1F17",     // Dark emerald card background
    textPrimary: "#F0FDF4", // Soft green-tinted white
    textSecondary: "#86EFAC", // Subdued mint green text
    border: "#143827",      // Subtle dark green border
    // Waste management theme colors
    primary: "#22C55E", // Bright Eco-green
    accent: "#14B8A6", // Bright Teal
    warning: "#FBBF24", // Bright Amber
    danger: "#F87171", // Bright Red
  },
};

export type ThemeMode = "light" | "dark";
export type ThemeColors = typeof COLOR_PALETTES.light;

interface ThemeContextType {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2. Provider Component
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const colors = COLOR_PALETTES[mode];

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom Hook
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};