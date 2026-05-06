import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-slate-900">404</h1>
      <p className="text-xl text-slate-600 mt-4 mb-8">Page not found</p>
      <Link to="/" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold">Return Home</Link>
    </div>
  );
};
export default NotFound;
