import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import * as requestApi from "../api/requestApi";
import {
  LOAN_TYPES,
  validateRemarks,
  validateRequestForm,
} from "../utils/validators";
import StatusBadge from "../components/StatusBadge";
import ConfirmInline from "../components/ConfirmInline";
import Message from "../components/Message";
import Loading from "../components/Loading";

const RequestDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [mode, setMode] = useState("view");
  const [actionState, setActionState] = useState("idle");
  const [actionSuccess, setActionSuccess] = useState(
    location.state?.successMessage || ""
  );
  const [actionError, setActionError] = useState("");
  const [actionErrorsList, setActionErrorsList] = useState([]);

  // Edit draft state
  const [editLoanType, setEditLoanType] = useState("HOME");
  const [editAmount, setEditAmount] = useState("");
  const [editTenureMonths, setEditTenureMonths] = useState("");
  const [editPurpose, setEditPurpose] = useState("");
  const [editFieldErrors, setEditFieldErrors] = useState({});

  // Admin decision state
  const [remarks, setRemarks] = useState("");
  const [remarksError, setRemarksError] = useState("");

  const fetchRequest = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await requestApi.getRequestById(id);
      const data = res.data.data;
      setRequest(data);
      setEditLoanType(data.loanType);
      setEditAmount(String(data.amount));
      setEditTenureMonths(String(data.tenureMonths));
      setEditPurpose(data.purpose);
    } catch (err) {
      if (!err.response) {
        setLoadError("Cannot reach the server. Please try again.");
      } else if (err.response.status !== 401) {
        setLoadError(err.response.data?.message || "Failed to load request.");
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRequest();
  }, [fetchRequest]);

  const clearActionFeedback = () => {
    setActionSuccess("");
    setActionError("");
    setActionErrorsList([]);
    setRemarksError("");
    setEditFieldErrors({});
  };

  const handleActionError = async (err) => {
    setActionState("failed");
    if (!err.response) {
      setActionError("Cannot reach the server. Please try again.");
      return;
    }

    const status = err.response.status;
    if (status === 401) {
      return;
    }

    const data = err.response.data || {};
    setActionError(data.message || "Action failed.");
    if (Array.isArray(data.errors)) {
      setActionErrorsList(data.errors);
    }

    if (status === 409) {
      setMode("view");
      await fetchRequest();
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (actionState === "running") return;

    clearActionFeedback();
    const errors = validateRequestForm({
      loanType: editLoanType,
      amount: editAmount,
      tenureMonths: editTenureMonths,
      purpose: editPurpose,
    });
    if (Object.keys(errors).length > 0) {
      setEditFieldErrors(errors);
      return;
    }

    setActionState("running");
    try {
      const res = await requestApi.updateDraft(id, {
        loanType: editLoanType,
        amount: Number(editAmount),
        tenureMonths: Number(editTenureMonths),
        purpose: editPurpose.trim(),
      });
      setActionState("done");
      setActionSuccess(res.data.message);
      setMode("view");
      await fetchRequest();
    } catch (err) {
      await handleActionError(err);
    }
  };

  const handleSubmitDraft = async () => {
    if (actionState === "running") return;
    clearActionFeedback();
    setActionState("running");
    try {
      const res = await requestApi.submitDraft(id);
      setActionState("done");
      setActionSuccess(res.data.message);
      setMode("view");
      await fetchRequest();
    } catch (err) {
      await handleActionError(err);
    }
  };

  const handleDiscardDraft = async () => {
    if (actionState === "running") return;
    clearActionFeedback();
    setActionState("running");
    try {
      await requestApi.discardDraft(id);
      setActionState("done");
      navigate("/requests", {
        replace: true,
        state: { successMessage: "Draft discarded." },
      });
    } catch (err) {
      await handleActionError(err);
    }
  };

  const handleCancelRequest = async () => {
    if (actionState === "running") return;
    clearActionFeedback();
    setActionState("running");
    try {
      const res = await requestApi.cancelRequest(id);
      setActionState("done");
      setActionSuccess(res.data.message);
      setMode("view");
      await fetchRequest();
    } catch (err) {
      await handleActionError(err);
    }
  };

  const openDecisionConfirm = (targetStatus) => {
    clearActionFeedback();
    const err = validateRemarks(remarks, targetStatus === "REJECTED");
    if (err) {
      setRemarksError(err);
      return;
    }
    setMode(targetStatus === "APPROVED" ? "confirm-approve" : "confirm-reject");
  };

  const handleDecide = async (targetStatus) => {
    if (actionState === "running") return;
    clearActionFeedback();

    const err = validateRemarks(remarks, targetStatus === "REJECTED");
    if (err) {
      setRemarksError(err);
      return;
    }

    setActionState("running");
    try {
      const payload = { status: targetStatus };
      if (remarks.trim()) {
        payload.remarks = remarks.trim();
      }
      const res = await requestApi.decideRequest(id, payload);
      setActionState("done");
      setActionSuccess(res.data.message);
      setMode("view");
      await fetchRequest();
    } catch (errResponse) {
      await handleActionError(errResponse);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <Loading text="Loading request..." />
      </div>
    );
  }

  if (loadError || !request) {
    return (
      <div className="container">
        <h1>Request Details</h1>
        <Message type="error" text={loadError || "Request not found"} />
        <Link to="/requests" className="btn btn-secondary">
          Back to Requests
        </Link>
      </div>
    );
  }

  const isRunning = actionState === "running";
  const ownerId =
    typeof request.user === "object" ? request.user?._id : request.user;
  const isOwner = user?._id && ownerId && String(user._id) === String(ownerId);
  const isAdmin = user?.role === "ADMIN";

  return (
    <div className="container">
      <div className="header-bar">
        <h1 style={{ margin: 0 }}>
          Request Details <StatusBadge status={request.status} />
        </h1>
        <Link to="/requests" className="btn btn-secondary">
          Back to Requests
        </Link>
      </div>

      <Message type="success" text={actionSuccess} />
      <Message type="error" text={actionError} errors={actionErrorsList} />

      {mode === "edit" ? (
        <form onSubmit={handleSaveEdit} noValidate>
          <div className="form-group">
            <label htmlFor="edit-loan-type">Loan Type</label>
            <select
              id="edit-loan-type"
              value={editLoanType}
              onChange={(e) => setEditLoanType(e.target.value)}
              disabled={isRunning}
            >
              {LOAN_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {editFieldErrors.loanType && (
              <p className="field-error">{editFieldErrors.loanType}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="edit-amount">Amount</label>
            <input
              id="edit-amount"
              type="number"
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
              disabled={isRunning}
            />
            {editFieldErrors.amount && (
              <p className="field-error">{editFieldErrors.amount}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="edit-tenure">Tenure (months)</label>
            <input
              id="edit-tenure"
              type="number"
              value={editTenureMonths}
              onChange={(e) => setEditTenureMonths(e.target.value)}
              disabled={isRunning}
            />
            {editFieldErrors.tenureMonths && (
              <p className="field-error">{editFieldErrors.tenureMonths}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="edit-purpose">Purpose</label>
            <textarea
              id="edit-purpose"
              rows={3}
              value={editPurpose}
              onChange={(e) => setEditPurpose(e.target.value)}
              disabled={isRunning}
            />
            {editFieldErrors.purpose && (
              <p className="field-error">{editFieldErrors.purpose}</p>
            )}
          </div>

          <div className="actions">
            <button type="submit" disabled={isRunning}>
              {isRunning ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                clearActionFeedback();
                setMode("view");
              }}
              disabled={isRunning}
            >
              Cancel edit
            </button>
          </div>
        </form>
      ) : (
        <ul className="detail-list">
          <li>
            <strong>Loan Type:</strong> {request.loanType}
          </li>
          <li>
            <strong>Amount:</strong> {Number(request.amount).toLocaleString()}
          </li>
          <li>
            <strong>Tenure (Months):</strong> {request.tenureMonths}
          </li>
          <li>
            <strong>Purpose:</strong> {request.purpose}
          </li>
          <li>
            <strong>Status:</strong> <StatusBadge status={request.status} />
          </li>
          {request.user && typeof request.user === "object" && (
            <li>
              <strong>Requester:</strong> {request.user.name} ({request.user.email})
            </li>
          )}
          <li>
            <strong>Created At:</strong>{" "}
            {new Date(request.createdAt).toLocaleString()}
          </li>
          {request.submittedAt && (
            <li>
              <strong>Submitted At:</strong>{" "}
              {new Date(request.submittedAt).toLocaleString()}
            </li>
          )}
          {request.reviewedBy && (
            <li>
              <strong>Reviewed By:</strong> {request.reviewedBy.name}
            </li>
          )}
          {request.reviewedAt && (
            <li>
              <strong>Reviewed At:</strong>{" "}
              {new Date(request.reviewedAt).toLocaleString()}
            </li>
          )}
          {request.remarks && (
            <li>
              <strong>Remarks:</strong> {request.remarks}
            </li>
          )}
        </ul>
      )}

      {isOwner && request.status === "DRAFT" && mode !== "edit" && (
        <>
          <div className="actions">
            <button
              type="button"
              onClick={() => {
                clearActionFeedback();
                setMode("edit");
              }}
              disabled={isRunning}
            >
              Edit
            </button>
            <button
              type="button"
              className="success"
              onClick={() => {
                clearActionFeedback();
                setMode("confirm-submit");
              }}
              disabled={isRunning}
            >
              Submit
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => {
                clearActionFeedback();
                setMode("confirm-discard");
              }}
              disabled={isRunning}
            >
              Discard
            </button>
          </div>

          {mode === "confirm-submit" && (
            <ConfirmInline
              message="Are you sure? After submitting you cannot edit."
              confirmLabel={isRunning ? "Submitting..." : "Yes, submit"}
              onConfirm={handleSubmitDraft}
              onCancel={() => setMode("view")}
              disabled={isRunning}
            />
          )}

          {mode === "confirm-discard" && (
            <ConfirmInline
              message="Are you sure you want to discard this draft?"
              confirmLabel={isRunning ? "Discarding..." : "Yes, discard"}
              onConfirm={handleDiscardDraft}
              onCancel={() => setMode("view")}
              disabled={isRunning}
            />
          )}
        </>
      )}

      {isOwner && request.status === "PENDING" && (
        <>
          <div className="actions">
            <button
              type="button"
              className="danger"
              onClick={() => {
                clearActionFeedback();
                setMode("confirm-cancel");
              }}
              disabled={isRunning}
            >
              Cancel request
            </button>
          </div>

          {mode === "confirm-cancel" && (
            <ConfirmInline
              message="Are you sure you want to cancel this request?"
              confirmLabel={isRunning ? "Cancelling..." : "Yes, cancel"}
              onConfirm={handleCancelRequest}
              onCancel={() => setMode("view")}
              disabled={isRunning}
            />
          )}
        </>
      )}

      {isAdmin && request.status === "PENDING" && (
        <div style={{ marginTop: "20px" }}>
          <div className="form-group">
            <label htmlFor="admin-remarks">
              Remarks (optional for Approve, required for Reject, max 300 chars)
            </label>
            <textarea
              id="admin-remarks"
              rows={3}
              maxLength={300}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              disabled={isRunning}
            />
            {remarksError && <p className="field-error">{remarksError}</p>}
          </div>

          <div className="actions">
            <button
              type="button"
              className="success"
              onClick={() => openDecisionConfirm("APPROVED")}
              disabled={isRunning}
            >
              Approve
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => openDecisionConfirm("REJECTED")}
              disabled={isRunning}
            >
              Reject
            </button>
          </div>

          {mode === "confirm-approve" && (
            <ConfirmInline
              message="Are you sure you want to approve this request?"
              confirmLabel={isRunning ? "Approving..." : "Yes, approve"}
              onConfirm={() => handleDecide("APPROVED")}
              onCancel={() => setMode("view")}
              disabled={isRunning}
            />
          )}

          {mode === "confirm-reject" && (
            <ConfirmInline
              message="Are you sure you want to reject this request?"
              confirmLabel={isRunning ? "Rejecting..." : "Yes, reject"}
              onConfirm={() => handleDecide("REJECTED")}
              onCancel={() => setMode("view")}
              disabled={isRunning}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default RequestDetailPage;
