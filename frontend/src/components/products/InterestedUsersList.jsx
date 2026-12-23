import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import { getInterestedUsers } from "../../api/products";

export default function InterestedUsersList({ productId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getInterestedUsers(productId)
      .then((data) => {
        if (!ignore) setUsers(data.users || []);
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
  }, [productId]);

  return (
    <div className="rounded-xl bg-slate-50 p-3">
      {loading && (
        <p className="text-xs text-slate-600">Loading interested users...</p>
      )}
      <Alert type="error">{error}</Alert>
      {!loading && !error && users.length === 0 && (
        <p className="text-xs text-slate-600">
          No customers have saved this product yet.
        </p>
      )}
      <ul className="flex flex-col gap-2.5">
        {users.map((user) => (
          <li key={user.id} className="flex items-center gap-2.5">
            <Avatar user={user} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-navy-900">
                {user.name}
              </p>
              <p className="truncate text-[11px] text-slate-500">{user.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
