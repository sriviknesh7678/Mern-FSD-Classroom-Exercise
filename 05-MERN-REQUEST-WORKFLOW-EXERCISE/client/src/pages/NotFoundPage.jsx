import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="container container-narrow">
      <h1>404 - Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <p className="link-row">
        <Link to="/">Go to home</Link>
      </p>
    </div>
  );
};

export default NotFoundPage;
