import { Navigate, useLocation } from "react-router";
import LoaderSpinner from "../components/Shared/LoaderSpinner/LoaderSpinner";
import useAuth from "../hooks/useAuth"


const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    
    if(loading) return <LoaderSpinner/>
    if(user) return  children

    return <Navigate to="/login" state={location.pathname} replace='true' />
}

export default PrivateRoute