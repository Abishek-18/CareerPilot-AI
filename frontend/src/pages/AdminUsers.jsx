import React, { useEffect, useState } from 'react';
import { Trash2, Shield, User } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../services/api';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get all users
  const fetchUsers = async () => {
    try {
      const res = await API.get('/users');

      console.log(
        'Users API:',
        JSON.stringify(res.data, null, 2)
      );

      setUsers(res.data?.data || []);
    } catch (error) {
      console.error('Fetch Users Error:', error);

      toast.error(
        error.response?.data?.message ||
          'Failed to load users'
      );

      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Change role
  const changeRole = async (id, role) => {
    try {
      const res = await API.patch(
        `/users/${id}/role`,
        { role }
      );

      setUsers((prev) =>
        prev.map((user) =>
          user._id === id
            ? res.data.data
            : user
        )
      );

      toast.success('Role updated successfully');
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          'Failed to update role'
      );
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/users/${id}`);

      setUsers((prev) =>
        prev.filter((user) => user._id !== id)
      );

      toast.success('User deleted successfully');
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          'Failed to delete user'
      );
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">
          Manage Users
        </h1>

        <p className="text-gray-500">
          Manage CareerPilot users and their roles.
        </p>
      </div>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr className="border-b">
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user._id}
                  className="border-b"
                >

                  {/* User */}
                  <td className="p-3">
                    <div className="flex items-center gap-2">

                      {user.role === 'admin' ? (
                        <Shield size={18} />
                      ) : (
                        <User size={18} />
                      )}

                      <span>
                        {user.name}
                      </span>

                    </div>
                  </td>

                  {/* Email */}
                  <td className="p-3">
                    {user.email}
                  </td>

                  {/* Role */}
                  <td className="p-3">

                    <select
                      value={user.role}
                      onChange={(e) =>
                        changeRole(
                          user._id,
                          e.target.value
                        )
                      }
                      className="border rounded px-2 py-1"
                    >

                      <option value="seeker">
                        Seeker
                      </option>

                      <option value="admin">
                        Admin
                      </option>

                    </select>

                  </td>

                  {/* Delete */}
                  <td className="p-3">

                    <button
                      onClick={() =>
                        deleteUser(user._id)
                      }
                      className="text-red-500 hover:text-red-700"
                      title="Delete User"
                    >
                      <Trash2 size={18} />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {/* No Users */}
          {users.length === 0 && (
            <p className="text-center py-6 text-gray-500">
              No users found.
            </p>
          )}

        </div>
      </Card>

    </div>
  );
};

export default AdminUsers;