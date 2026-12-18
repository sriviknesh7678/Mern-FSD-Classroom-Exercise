import { useState } from "react";
import { Link, useNavigate } from "react-router";
import * as requestApi from "../api/requestApi";
import { LOAN_TYPES, validateRequestForm } from "../utils/validators";
import Message from "../components/Message";

const RequestNewPage = () => {
  const navigate = useNavigate();

  const [loanType, setLoanType] = useState("HOME");
  const [amount, setAmount] = useState("");
  const [tenureMonths, setTenureMonths] = useState("");
  const [purpose, setPurpose] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [serverErrorsList, setServerErrorsList] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setFieldErrors({});
    setServerError("");
    setServerErrorsList([]);

    const errors = validateRequestForm({
      loanType,
      amount,
      tenureMonths,
      purpose,
    });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await requestApi.createDraft({
        loanType,
        amount: Number(amount),
        tenureMonths: Number(tenureMonths),
        purpose: purpose.trim(),
      });

      const created = res.data.data;
      navigate(`/requests/${created._id}`, {
        replace: true,
        state: {
          successMessage: "Draft saved. Submit it when you are ready.",
        },
      });
    } catch (err) {
      if (!err.response) {
        setServerError("Cannot reach the server. Please try again.");
      } else if (err.response.status !== 401) {
        const data = err.response.data || {};
        setServerError(data.message || "Failed to save draft.");
        if (Array.isArray(data.errors)) {
          setServerErrorsList(data.errors);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container container-narrow">
      <div className="header-bar">
        <h1 style={{ margin: 0 }}>New Loan Request</h1>
        <Link to="/requests" className="btn btn-secondary">
          Back to Requests
        </Link>
      </div>

      <Message type="error" text={serverError} errors={serverErrorsList} />

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="loan-type">Loan Type</label>
          <select
            id="loan-type"
            value={loanType}
            onChange={(e) => setLoanType(e.target.value)}
            disabled={submitting}
          >
            {LOAN_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {fieldErrors.loanType && (
            <p className="field-error">{fieldErrors.loanType}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="loan-amount">Amount</label>
          <input
            id="loan-amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={submitting}
          />
          {fieldErrors.amount && (
            <p className="field-error">{fieldErrors.amount}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="loan-tenure">Tenure (months)</label>
          <input
            id="loan-tenure"
            type="number"
            value={tenureMonths}
            onChange={(e) => setTenureMonths(e.target.value)}
            disabled={submitting}
          />
          {fieldErrors.tenureMonths && (
            <p className="field-error">{fieldErrors.tenureMonths}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="loan-purpose">Purpose</label>
          <textarea
            id="loan-purpose"
            rows={3}
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            disabled={submitting}
          />
          {fieldErrors.purpose && (
            <p className="field-error">{fieldErrors.purpose}</p>
          )}
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : "Save as draft"}
        </button>
      </form>
    </div>
  );
};

export default RequestNewPage;
