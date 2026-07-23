import React, { useState, useEffect } from 'react';
import HomeCarousel from './HomeCarousel';
import UserList from './UserList';
import LikeWrapper from './LikeWrapper';
import { getUserProfile } from '../api/AuthApi';

function Home() {
    const [selectedUserId, setSelectedUserId] = useState('');
    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(true);

    // Fetch users
    useEffect(() => {
        const fetchAllUsers = async () => {
            try {
                const response = await getUserProfile();
                if (response.status === 200 && response.data?.users) {
                    setUsers(response.data.users);
                }
            } catch (error) {
                console.error("Error fetching users list:", error);
            } finally {
                setLoadingUsers(false);
            }
        };
        fetchAllUsers();
    }, []);

    return (
        <div className="main-content">
            <HomeCarousel />

            <div className="container mt-5">
                <div className="row">
                    <div className="col-md-3 mb-4">
                        <UserList
                            selectedUserId={selectedUserId}
                            setSelectedUserId={setSelectedUserId}
                            users={users}
                            loading={loadingUsers}
                        />
                    </div>

                    <div className="col-md-9">
                        <LikeWrapper
                            selectedUserId={selectedUserId}
                            users={users}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;