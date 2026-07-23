import React, { useState, useEffect } from 'react';
import { likeBlogApi, dislikeBlogApi } from '../api/AuthApi';

function LikeButton({ blogId, initialLiked = false, onStateToggle }) {
    const [liked, setLiked] = useState(initialLiked);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLiked(initialLiked);
    }, [initialLiked]);

    const handleLikeToggle = async (e) => {
        e.stopPropagation();
        if (loading) return;

        setLoading(true);
        try {
            if (liked) {
                const response = await dislikeBlogApi(blogId);
                if (response.status === 200) {
                    setLiked(false);
                    if (onStateToggle) onStateToggle(false);
                }
            } else {
                const response = await likeBlogApi(blogId);
                if (response.status === 200) {
                    setLiked(true);
                    if (onStateToggle) onStateToggle(true);
                }
            }
        } catch (error) {
            console.error("Error toggling like:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <i
            className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}
            style={{
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '22px',
                color: liked ? 'red' : 'gray',
                opacity: loading ? 0.6 : 1
            }}
            onClick={handleLikeToggle}
        ></i>
    );
}

export default LikeButton;
