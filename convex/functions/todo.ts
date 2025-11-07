// import { mutation, query } from "../_generated/server";
// import { v } from "convex/values";

// export const getTodos = query({
//   handler: async (ctx) => {
//     return await ctx.db.query("todos").order("desc").collect();
//   },
// });

// export const addTodo = mutation({
//   args: { text: v.string() },
//   handler: async (ctx, { text }) => {
//     await ctx.db.insert("todos", {
//       text,
//       id: Date.now().toString(),
//       completed: false,
//       createdAt: Date.now(),
//     });
//   },
// });

// export const toggleTodo = mutation({
//   args: { id: v.id("todos") },
//   handler: async (ctx, { id }) => {
//     const todo = await ctx.db.get(id);
//     if (!todo) throw new Error("Todo not found");
//     await ctx.db.patch(id, { completed: !todo.completed });
//   },
// });

// export const deleteTodo = mutation({
//   args: { id: v.id("todos") },
//   handler: async (ctx, { id }) => {
//     await ctx.db.delete(id);
//   },
// });

// export const clearCompleted = mutation({
//   handler: async (ctx) => {
//     const completed = await ctx.db
//       .query("todos")
//       .filter((q) => q.eq(q.field("completed"), true))
//       .collect();
//     for (const t of completed) await ctx.db.delete(t._id);
//   },
// });


// convex/functions/todos.ts
import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getTodos = query({
  handler: async (ctx) => {
    const rows = await ctx.db.query("todos").order("desc").collect();
    // Map _id to id (string) so client receives { id, text, completed, createdAt }
    return rows.map((r) => ({
      id: r._id.toString(),
      text: r.text,
      completed: r.completed,
      createdAt: r.createdAt,
    }));
  },
});

export const addTodo = mutation({
  args: { text: v.string() },
  handler: async (ctx, { text }) => {
    const id = await ctx.db.insert("todos", {
      text,
      completed: false,
      createdAt: Date.now(),
    });
    // Optionally return id.toString() if you want
    return id.toString();
  },
});

export const toggleTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    const todo = await ctx.db.get(id);
    if (!todo) throw new Error("Todo not found");
    await ctx.db.patch(id, { completed: !todo.completed });
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
  },
});

export const clearCompleted = mutation({
  handler: async (ctx) => {
    const completed = await ctx.db
      .query("todos")
      .filter((q) => q.eq(q.field("completed"), true))
      .collect();
    for (const t of completed) await ctx.db.delete(t._id);
  },
});
