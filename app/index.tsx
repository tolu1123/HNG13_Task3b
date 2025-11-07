import { ThemeProvider } from "@/components/ThemeProvider";
import TodoScreen from "@/components/TodoScreen";
import { ConvexProvider } from "convex/react";
import { convex } from "@/lib/ConvexClient";

export default function Index() {
  return (
    <>
      <ConvexProvider client={convex}>
        <ThemeProvider>
          <TodoScreen />
        </ThemeProvider>
      </ConvexProvider>
    </>
  );
}
