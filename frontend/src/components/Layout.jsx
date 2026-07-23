import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Layout() {

    //scroll to top
    const { pathname } = useLocation();

    // Scroll to the top of the page when the pathname changes
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [pathname]);

    return (
        <div>
            <Navbar />
            <div className="main-content">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
}

export default Layout;
