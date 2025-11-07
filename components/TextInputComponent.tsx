import React, { useState } from "react";
import { TextInput, View, StyleSheet } from "react-native";
import { useTheme } from "@/components/ThemeProvider";

type TextInputProps = {
  setTodo: (todo: string) => void;
};

export default function TextInputComponent({ setTodo }: TextInputProps) {
  const [text, setText] = useState("");
  const { theme, mode } = useTheme();

  const handleSubmit = () => {
    if (!text.trim()) return;
    setTodo(text);
    setText("");
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Static Unchecked Circle */}
      <View style={[styles.circle, mode==="light" ? { borderColor: "#9495A5" } : { borderColor: "#767992" }]} />

      {/* Input */}
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Create a new todo..."
        placeholderTextColor="#9CA3AF"
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
        style={[styles.input, mode==="light" ? { color: "#9495A5" } : { color: "#767992" }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    paddingVertical: 0, // aligns text perfectly with circle
  },
});
