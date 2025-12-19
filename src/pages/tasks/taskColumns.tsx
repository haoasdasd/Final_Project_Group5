import { ColumnDef } from "@tanstack/react-table";

export type Task = {
  id: string;
  title: string;
  status?: string;
};

export const taskColumns: ColumnDef<Task>[] = [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
];
