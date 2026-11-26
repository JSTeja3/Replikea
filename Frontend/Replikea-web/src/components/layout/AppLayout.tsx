
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet, useLocation } from "react-router-dom";


function AppLayout() {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const location = useLocation();

    const pageDetails: Record<string, { title: string; description: string }> = {
        "/": {
            title: "Dashboard",
            description: "Overview of your workspace."
        },
        "/products": {
            title: "Product Management",
            description: "Manage and maintain your product information."
        },
        "/product-documentation": {
            title: "Product Documentation",
            description: "Manage product documentation."
        },
        "/document-management": {
            title: "Document Management",
            description: "Manage and maintain your document information."
        },
        "/project-management": {
            title: "Project Management",
            description: "Manage projects and activities."
        },
        "/notifications": {
            title: "Notifications",
            description: "Stay updated on your activities."
        },
        "/help": {
            title: "Help",
            description: "Find assistance and application information."
        }
    };

    const currentPage = pageDetails[location.pathname] ?? {
        title: "Replikea",
        description: ""
    };

    function toggleSidebar() {
        setIsSidebarCollapsed(previous => !previous);
    }

    return (
        <div className="app-layout">
            <Sidebar isCollapsed={isSidebarCollapsed}/>

            <div className="app-main">
                <Header isCollapsed={isSidebarCollapsed} onMenuClick={toggleSidebar} title={currentPage.title} description={currentPage.description}/>
                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AppLayout;
