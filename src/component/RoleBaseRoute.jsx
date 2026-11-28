import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate } from 'react-router';

const RoleBaseRoute = ({ children, allowedRoles }) => {
    const { user } = useAuth();

    const userRole = user?.role?.toLowerCase();

    const isAllowed = allowedRoles.some(
        role => role.toLowerCase() === userRole
    );

    console.log("User Role:", userRole);
    console.log("Allowed Roles:", allowedRoles);
    console.log("Access Allowed:", isAllowed);

    if (!isAllowed) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default RoleBaseRoute;