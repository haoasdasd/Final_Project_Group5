import { supabase } from "../config/supabase";

export const createTask = async (taskData: {
  title: string;
  description?: string;
  created_by: string;
}) => {
  const { data: task, error } = await supabase
    .from("tasks")
    .insert(taskData)
    .select("*")
    .single();

  if (error) throw error;

  return task;
};

export const getTasks = async () => {
  const { data, error } = await supabase.from("tasks").select("*");
  if (error) throw error;
  return data;
};

export const updateTask = async (taskId: string, updates: any) => {
  const { data, error } = await supabase
    .from("tasks")
    .update(updates)
    .eq("id", taskId)
    .select("*")
    .single();
  if (error) throw error;
  return data;
};

export const deleteTask = async (taskId: string) => {
  const { error } = await supabase.from("tasks").delete().eq("id", taskId);
  if (error) throw error;
  return { message: "Task deleted" };
};

export const getTaskStatsService = async () => {
  const total = await supabase.from("tasks").select("*", { count: "exact", head: true });
  const completed = await supabase.from("tasks").select("*", { count: "exact", head: true }).eq("status", "completed");
  const processing = await supabase.from("tasks").select("*", { count: "exact", head: true }).eq("status", "processing");
  const overdue = await supabase.from("tasks").select("*", { count: "exact", head: true }).eq("status", "overdue");

  return {
    total: total.count ?? 0,
    completed: completed.count ?? 0,
    processing: processing.count ?? 0,
    overdue: overdue.count ?? 0
  };
};