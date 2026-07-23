import React, { useState, useEffect } from 'react';
import Userdetails from './Userdetails';
import Userblog from './Userblog';
import { getLoginUser } from '../api/AuthApi';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [myBlogs, setMyBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const response = await getLoginUser();
                if (response.status === 200 && response.data) {
                    setUser(response.data.userdetail);
                    setMyBlogs(response.data.loginuserblog || []);
                }
            } catch (error) {
                console.error("Profile API Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfileData();
    }, []);

    if (loading) {
        return <div className="text-center p-5 text-muted fw-semibold">Loading profile...</div>;
    }

    return (
        <div className="profile-page-wrapper py-5" style={{ minHeight: '80vh', margin: '60px 0' }} >
            <Userdetails user={user} />
            <Userblog myBlogs={myBlogs} user={user} />
        </div>
    );
};

export default Profile;
