import { useTheme } from "@/components/ThemeProvider";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Filter = "all" | "active" | "completed";

type Props = {
  selected: Filter;
  onChange: (filter: Filter) => void;
};

export const TodoFilterBar: React.FC<Props> = ({ selected, onChange }) => {
  const { theme, mode } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      {(["all", "active", "completed"] as Filter[]).map((filter) => (
        <TouchableOpacity
          key={filter}
          onPress={() => onChange(filter)}
          style={styles.filterButton}
        >
          <Text
            style={[
              styles.text,
              selected === filter && styles.selectedText,
              mode === "dark" && selected !== filter &&{ color: "#4D5067" },
              mode === "light" && selected !== filter && { color: "#D1D2DA" },
            ]}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 12,
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  filterButton: {
    paddingHorizontal: 10,
  },
  text: {
    color: "#9CA3AF",
    fontSize: 15,
    fontWeight: "500",
  },
  selectedText: {
    color: "#2563EB",
  },
});
