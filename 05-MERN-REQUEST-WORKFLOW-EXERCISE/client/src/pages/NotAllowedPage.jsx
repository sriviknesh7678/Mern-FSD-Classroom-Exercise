import { Link } from "react-router";

const NotAllowedPage = () => {
  return (
    <div className="container container-narrow">
      <h1>Not Allowed</h1>
      <p>You do not have permission to view this page.</p>
      <p className="link-row">
        <Link to="/requests">Go to Requests</Link>
      </p>
    </div>
  );
};

export default NotAllowedPage;
