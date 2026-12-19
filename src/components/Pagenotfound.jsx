import { Link } from "react-router-dom";

const Pagenotfound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 bg-gray-50">
      <h1 className="text- leading-none font-bold text-gray-900">404</h1>
      <h2 className="text-3xl font-semibold text-gray-900 mt-2">
        Page Not Found
      </h2>
      <p className="text-gray-500 mt-3 mb-8 max-w-md">
        Sorry, the page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};
export default Pagenotfound;
