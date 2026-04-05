import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // Check if user data exists in localStorage (or your Auth Context)
    const user = JSON.parse(sessionStorage.getItem("user"));

    if (!user) {
        // User is not logged in, redirect to login page
        return <Navigate to="/login" replace />;
    }

    // User is logged in, render the page
    return children;
};

export default ProtectedRoute;