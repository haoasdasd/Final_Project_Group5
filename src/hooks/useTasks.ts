import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Task } from "@/api/task.api";
import { taskApi } from "@/api/task.api";

/**
 * Get all tasks
 */
export const useTasks = () =>
  useQuery<Task[], Error>({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await taskApi.getAll();
      return res.data;
    },
    staleTime: 1000 * 60,
  });

/**
 * Create task (admin)
 */
export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation<Task, Error, { title: string; description?: string }>({
    mutationFn: (data) => taskApi.create(data).then(res => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"], exact: true }),
  });
};

/**
 * Update task (admin)
 */
export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation<Task, Error, { id: string; data: Partial<Task> }>({
    mutationFn: ({ id, data }) => taskApi.update(id, data).then(res => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"], exact: true }),
  });
};

/**
 * Delete task (admin)
 */
export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation<{ message: string }, Error, string>({
    mutationFn: (id) => taskApi.delete(id).then(res => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"], exact: true }),
  });
};
