const Message = ({ type = "error", text, errors = [] }) => {
  if (!text) return null;

  const className = type === "success" ? "alert alert-success" : "alert alert-error";
  const role = type === "success" ? "status" : "alert";

  return (
    <div className={className} role={role}>
      <div>{text}</div>
      {Array.isArray(errors) && errors.length > 0 && (
        <ul>
          {errors.map((err, index) => (
            <li key={index}>{err}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Message;
