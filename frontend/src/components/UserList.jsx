import React from 'react';
import '../styles/Home.css'
import defaultUserPic from '../assets/group.webp';

function UserList({ selectedUserId, setSelectedUserId, users, loading }) {

    if (loading) {
        return <div className="text-center p-3 small text-muted">Loading users...</div>;
    }

    return (
        <div className="user-list-container shadow-sm">
            <h5 className="section-usertitle">User List</h5>
            <ul className="user-items">

                {/* all users row */}
                <li
                    onClick={() => setSelectedUserId('')}
                    style={{ cursor: 'pointer' }}
                    className={`all-users-row ${selectedUserId === '' ? 'active-user-item' : ''}`}
                >
                    <img src={defaultUserPic} className="mini-profile" alt="All Users" />
                    <span>All Users</span>
                </li>

                {users?.length === 0 ? (
                    <li className="text-muted small ps-2">No users found</li>
                ) : (
                    users?.map((user) => (
                        <li
                            key={user._id}
                            onClick={() => setSelectedUserId(user._id)}
                            style={{ cursor: 'pointer' }}
                            className={selectedUserId === user._id ? 'active-user-item' : ''}
                        >
                            <img
                                src={
                                    user.userphoto
                                        ? user.userphoto.startsWith('http')
                                            ? user.userphoto
                                            : `http://localhost:3015/${user.userphoto}`
                                        : defaultUserPic
                                }
                                className="mini-profile"
                                alt={user.firstname}
                                onError={(e) => { e.target.src = defaultUserPic; }}
                            />
                            <span>{`${user.firstname} ${user.lastname}`}</span>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default UserList;
