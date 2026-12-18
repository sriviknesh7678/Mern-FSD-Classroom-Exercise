import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import * as requestApi from "../api/requestApi";
import StatusBadge from "../components/StatusBadge";
import Message from "../components/Message";
import Loading from "../components/Loading";

const USER_STATUSES = ["ALL", "DRAFT", "PENDING", "APPROVED", "REJECTED", "CANCELLED"];
const ADMIN_STATUSES = ["ALL", "PENDING", "APPROVED", "REJECTED", "CANCELLED"];

const RequestsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const flashSuccess = location.state?.successMessage || "";
  const isAdmin = user?.role === "ADMIN";
  const statusOptions = isAdmin ? ADMIN_STATUSES : USER_STATUSES;

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    let ignore = false;

    const fetchRequests = async () => {
      setLoading(true);
      setError("");
      try {
        const res = isAdmin
          ? await requestApi.getAllRequests()
          : await requestApi.getMyRequests();
        if (!ignore) {
          setRequests(res.data.data || []);
        }
      } catch (err) {
        if (!ignore) {
          if (!err.response) {
            setError("Cannot reach the server. Please try again.");
          } else if (err.response.status !== 401) {
            setError(err.response.data?.message || "Failed to load requests.");
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchRequests();
    return () => {
      ignore = true;
    };
  }, [isAdmin]);

  const filteredRequests =
    statusFilter === "ALL"
      ? requests
      : requests.filter((reqItem) => reqItem.status === statusFilter);

  return (
    <div className="container">
      <div className="header-bar">
        <h1 style={{ margin: 0 }}>
          {isAdmin ? "All Loan Requests" : "My Loan Requests"}
        </h1>
        <div className="actions" style={{ marginTop: 0 }}>
          {!isAdmin && (
            <Link to="/requests/new" className="btn">
              New request
            </Link>
          )}
          <Link to="/dashboard" className="btn btn-secondary">
            Dashboard
          </Link>
        </div>
      </div>

      <Message type="success" text={flashSuccess} />
      <Message type="error" text={error} />

      <div className="filter-row">
        <label htmlFor="status-filter" style={{ marginBottom: 0 }}>
          Status:
        </label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {statusOptions.map((statusOption) => (
            <option key={statusOption} value={statusOption}>
              {statusOption === "ALL" ? "All" : statusOption}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loading text="Loading requests..." />
      ) : filteredRequests.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Tenure (Months)</th>
              <th>Status</th>
              {isAdmin && <th>Requester</th>}
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map((item) => (
              <tr
                key={item._id}
                onClick={() => navigate(`/requests/${item._id}`)}
              >
                <td>{item.loanType}</td>
                <td>{Number(item.amount).toLocaleString()}</td>
                <td>{item.tenureMonths}</td>
                <td>
                  <StatusBadge status={item.status} />
                </td>
                {isAdmin && (
                  <td>
                    {item.user?.name} ({item.user?.email})
                  </td>
                )}
                <td>{new Date(item.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RequestsPage;
