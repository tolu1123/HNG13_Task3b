import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";

import TextInputComponent from "@/components/TextInputComponent";
import { useTheme } from "@/components/ThemeProvider";
import TodoItem from "@/components/TodoItem";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { TodoFilterBar } from "../components/TodoFilterBar";
import { Id } from "@/convex/_generated/dataModel";


export default function TodoScreen() {
  const todos = useQuery(api.functions.todo.getTodos);
  const addTodo = useMutation(api.functions.todo.addTodo);
  const toggleTodo = useMutation(api.functions.todo.toggleTodo);
  const deleteTodo = useMutation(api.functions.todo.deleteTodo);
  const clearCompleted = useMutation(api.functions.todo.clearCompleted);

  const handleAdd = async (text: string) => await addTodo({ text });
  const handleToggle = async (id: Id<"todos">) => await toggleTodo({ id });
  const handleDelete = async (id: Id<"todos">) => await deleteTodo({ id });
  const handleClear = async () => await clearCompleted();
  const [filter, setFilter] = React.useState<"all" | "active" | "completed">(
    "all"
  );
  const { theme, mode, toggleTheme } = useTheme();

  const filteredTodos = todos !== undefined ? todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  }) : [];

  const headerImage =
    mode === "dark"
      ? require("@/assets/images/bg-dark.jpg")
      : require("@/assets/images/bg-light.jpg");

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar
        barStyle={mode === "dark" ? "light-content" : "dark-content"}
        translucent
        backgroundColor='transparent'
      />

      {/* HEADER BACKGROUND */}
      <View style={styles.headerContainer}>
        <Image
          source={headerImage}
          style={styles.headerImage}
          contentFit='cover'
          transition={300}
        />
      </View>

      {/* CONTENT */}
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>TODO</Text>
          <TouchableOpacity onPress={toggleTheme}>
            <Ionicons
              name={mode === "dark" ? "sunny" : "moon"}
              size={24}
              color='#fff'
            />
          </TouchableOpacity>
        </View>

        <TextInputComponent
          setTodo={(text) => handleAdd(text)}
        />

        <View style={styles.listContainer}>
          <View style={[styles.listInner, { backgroundColor: theme.primary }]}>
            <FlatList
              data={filteredTodos}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TodoItem
                  text={item.text}
                  completed={item.completed}
                  onToggle={() =>
                    handleToggle(item.id as Id<"todos">)
                  }
                  onDelete={() =>
                    handleDelete(item.id as Id<"todos">)
                  }
                />
              )}
            />

            <View style={styles.footer}>
              <Text style={styles.itemsLeft}>
                {todos ? todos.filter((t) => !t.completed).length : 0} items left
              </Text>
              <TouchableOpacity
                onPress={() => (handleClear())}
              >
                <Text style={styles.clearText}>Clear Completed</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TodoFilterBar selected={filter} onChange={setFilter} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    aspectRatio: 390 / 280, // or whatever ratio your design uses
    zIndex: 1, // behind everything
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  contentContainer: {
    flex: 1,
    paddingTop: 80, // leave room for the header image
    paddingHorizontal: 20,
    position: "relative",
    zIndex: 2, // above the header image
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    letterSpacing: 8,
  },
  listContainer: {
    flex: 1,
    marginTop: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  listInner: {
    borderRadius: 10,
    overflow: "hidden",
    justifyContent: "space-between",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  itemsLeft: {
    color: "#6B7280",
  },
  clearText: {
    color: "#6B7280",
  },
});
