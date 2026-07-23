import React, { useState, useEffect } from 'react';
import { getUserLikesApi } from '../api/AuthApi';
import BlogList from './BlogList';

function LikeWrapper(props) {
    const [userLikes, setUserLikes] = useState([]);
    const [likesLoading, setLikesLoading] = useState(true);

    // page under one time api call
    useEffect(() => {
        const fetchLikesOnce = async () => {
            try {
                const response = await getUserLikesApi();
                if (response.status === 200 && response.data.likes) {
                    setUserLikes(response.data.likes);
                }
            } catch (error) {
                console.error("Error fetching likes in wrapper:", error);
            } finally {
                setLikesLoading(false);
            }
        };

        fetchLikesOnce();
    }, []);

    // like ke dislike 
    const handleLikeToggle = (blogId, isLiked) => {
        if (isLiked) {
            setUserLikes(prev => [...prev, blogId]);
        } else {
            setUserLikes(prev => prev.filter(id => id !== blogId));
        }
    };

    if (likesLoading) {
        return <div className="text-center p-5 text-muted fw-semibold">Loading user data...</div>;
    }

    return (
        <BlogList
            {...props}
            userLikes={userLikes}
            onLikeToggle={handleLikeToggle}
        />
    );
}

export default LikeWrapper;
