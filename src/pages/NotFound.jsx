import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
    <h1 className="font-display text-8xl text-gold font-semibold">404</h1>
    <p className="text-ivory/60 mt-4 mb-8">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-gold">Back to Home</Link>
  </div>
);

export default NotFound;
