// ThemeProvider.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";
import { lightTheme, darkTheme } from "@/constants/themes";

type ThemeContextType = {
  theme: typeof lightTheme;
  mode: "light" | "dark";
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  mode: "light",
  toggleTheme: () => {},
});

const STORAGE_KEY = "user-theme";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemScheme = useColorScheme(); // "light" or "dark"
  const [mode, setMode] = useState<"light" | "dark">(systemScheme || "light");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load stored theme
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedMode = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedMode === "light" || savedMode === "dark") {
          setMode(savedMode);
        } else {
          setMode(systemScheme || "light");
        }
      } catch (error) {
        console.warn("Failed to load theme:", error);
      } finally {
        setIsLoaded(true);
      }
    };
    loadTheme();
  }, [systemScheme]);

  // Toggle theme & save
  const toggleTheme = async () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    await AsyncStorage.setItem(STORAGE_KEY, newMode);
  };

  const theme = mode === "dark" ? darkTheme : lightTheme;

  if (!isLoaded) return null; // Avoid flashing wrong theme

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
