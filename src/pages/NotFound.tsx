import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="text-center py-5">
      <h1 className="display-4">404</h1>
      <p className="lead">Unable to find the page.</p>
      <Link to="/tasks" className="btn btn-primary">Back to tasks</Link>
    </section>
  );
}

export default NotFound;
