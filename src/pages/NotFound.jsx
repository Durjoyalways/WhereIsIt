import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-7xl font-extrabold text-red-500 mb-4">404</h1>
      <p className="text-2xl text-gray-700 mb-6">Oops! Page Not Found.</p>
      <Link
        to="/"
        className="btn btn-primary px-6 py-3 font-semibold hover:bg-blue-700"
      >
        Go Back Home
      </Link>
    </div>
  );
}
