const ConfirmInline = ({
  message = "Are you sure?",
  confirmLabel = "Yes",
  cancelLabel = "No",
  onConfirm,
  onCancel,
  disabled = false,
}) => {
  return (
    <div className="confirm-box">
      <p style={{ margin: "0 0 10px" }}>{message}</p>
      <div className="actions" style={{ marginTop: 0 }}>
        <button type="button" onClick={onConfirm} disabled={disabled}>
          {confirmLabel}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={onCancel}
          disabled={disabled}
        >
          {cancelLabel}
        </button>
      </div>
    </div>
  );
};

export default ConfirmInline;
