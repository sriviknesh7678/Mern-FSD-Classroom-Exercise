const STATUS_CLASS = {
  DRAFT: "badge badge-draft",
  PENDING: "badge badge-pending",
  APPROVED: "badge badge-approved",
  REJECTED: "badge badge-rejected",
  CANCELLED: "badge badge-cancelled",
};

const StatusBadge = ({ status }) => {
  const cls = STATUS_CLASS[status] || "badge";
  return <span className={cls}>{status}</span>;
};

export default StatusBadge;
