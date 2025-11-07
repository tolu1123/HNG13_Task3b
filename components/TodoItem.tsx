import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/components/ThemeProvider";

type TodoItemProps = {
  text: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
};

const TodoItem = ({
  text,
  completed,
  onToggle,
  onDelete,
}: TodoItemProps) => {
  const { theme, mode } = useTheme();
  return (
    <View style={[styles.container, {backgroundColor: theme.primary}]}>
      <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
        {completed ? (
          <Ionicons name="checkmark-circle" size={24} color="#7C3AED" />
        ) : (
          <Ionicons name="ellipse-outline" size={24} color="#d1d5db" />
        )}
      </TouchableOpacity>

      <Text
        style={[
          styles.text,
          completed && { textDecorationLine: "line-through", color: "#9CA3AF" },
          completed && mode === "dark" && { color: "#4D5067" },
          completed && mode === "light" && { color: "#D1D2DA" },
          !completed && { color: theme.todotext },
        ]}
      >
        {text}
      </Text>

      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="close-outline" size={24} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  checkbox: {
    marginRight: 12,
  },
  text: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
  },
});
