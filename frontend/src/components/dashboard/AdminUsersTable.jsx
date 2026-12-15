import { useEffect, useState } from "react";
import Card from "../ui/Card";
import Alert from "../ui/Alert";
import { getAllUsers } from "../../api/auth";
import { formatDateTime } from "../../utils/formatters";

export default function AdminUsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getAllUsers()
      .then((data) => {
        if (ignore) return;
        setUsers(data.users || []);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <Card>
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-navy-900">
            Registered Users &amp; Account Dates
          </h3>
          <p className="mt-0.5 text-sm text-slate-600">
            All user accounts stored in PostgreSQL ({users.length} total).
          </p>
        </div>
        <span className="w-fit rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
          Admin Only (RBAC)
        </span>
      </div>

      <div className="mt-4">
        <Alert type="error">{error}</Alert>
      </div>

      {loading ? (
        <p className="mt-4 text-sm text-slate-600">Loading users...</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 pr-4">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="py-3 pl-4">Created Date &amp; Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((account) => (
                <tr key={account.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-4 font-semibold text-slate-500">
                    #{account.id}
                  </td>
                  <td className="px-4 py-3 font-semibold text-navy-900">
                    {account.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{account.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        account.role === "admin"
                          ? "bg-brand-100 text-brand-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {account.role}
                    </span>
                  </td>
                  <td className="py-3 pl-4 font-medium text-navy-900">
                    {formatDateTime(account.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
