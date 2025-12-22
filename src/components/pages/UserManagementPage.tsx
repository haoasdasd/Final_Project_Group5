// src/components/pages/UserManagementPage.tsx
import { useEffect, useState } from "react";
import { authApi, type User } from "@/api/auth.api"; // authApi cần có getUsers() + updateRole()
import { toast } from "react-hot-toast";

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await authApi.getUsers(); // GET /api/users
      setUsers(res.data);
    } catch (err: any) {
      toast.error("Failed to load users");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: "user" | "admin") => {
    try {
      await authApi.updateRole(userId, newRole); // PUT /api/users/:id/role
      toast.success("Role updated");
      fetchUsers(); // refresh danh sách
    } catch (err: any) {
      toast.error("Failed to update role");
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-xl font-semibold mb-4">User Management</h2>
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="w-full bg-white rounded-xl shadow overflow-hidden">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Role</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">{u.role}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  {u.role === "user" ? (
                    <button
                      onClick={() => handleRoleChange(u.id, "admin")}
                      className="px-3 py-1 text-blue-600 border border-blue-500 rounded-lg hover:bg-blue-50"
                    >
                      Promote to Admin
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRoleChange(u.id, "user")}
                      className="px-3 py-1 text-yellow-600 border border-yellow-500 rounded-lg hover:bg-yellow-50"
                    >
                      Demote to User
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
