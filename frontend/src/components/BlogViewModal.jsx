import React, { useEffect } from "react";

const BlogViewModal = ({ blogData, onClose }) => {
    const data = blogData || { title: "", category: "", description: "", blogImagePath: "" };

    useEffect(() => {
        if (blogData) {
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";
            document.body.classList.add("modal-open");
        }
        return () => {
            document.body.style.overflow = "unset";
            document.documentElement.style.overflow = "unset";
            document.body.classList.remove("modal-open");
        };
    }, [blogData]);


    return (
        <div className="modal fade" id="viewBlogModal" tabIndex="-1" aria-labelledby="viewBlogModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content" style={{ borderRadius: '12px', overflow: 'hidden' }}>

                    {/* Modal Header */}
                    <div className="modal-header">
                        <h4 className="modal-title fw-bold text-primary" id="viewBlogModalLabel">
                            Blog Details
                        </h4>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            onClick={onClose}
                        ></button>
                    </div>

                    {/* Modal Body */}
                    <div className="modal-body text-start">
                        {/* Image Section */}
                        {data.blogImagePath && (
                            <img
                                src={data.blogImagePath}
                                alt={data.title}
                                className="img-fluid w-100 shadow-sm rounded-3"
                                style={{ maxHeight: '250px', objectFit: 'cover' }}
                            />
                        )}

                        <div className="mt-4">
                            {/* Title */}
                            <h4 className="fw-bold text-dark mb-3 mt-1">{data.title}</h4>

                            {/* Category Badge */}
                            <span className="badge bg-primary mb-2 px-3 py-2 text-white">
                                {data.category}
                            </span>

                            {/* Description */}
                            <p className="text-secondary" style={{ lineHeight: "1.6", textAlign: "justify", whiteSpace: "pre-line" }}>
                                {data.description}
                            </p>
                        </div>
                    </div>

                    {/* Modal Footer */}
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary fw-semibold"
                            data-bs-dismiss="modal"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BlogViewModal;