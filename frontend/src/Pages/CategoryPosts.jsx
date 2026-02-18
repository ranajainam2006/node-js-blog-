import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import Api from "../Layout/Api";
import "../styles/Post.css";

export default function CategoryPosts() {
  const { categoryId } = useParams();
  const [posts, setPosts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);

        // Fetch category details
        const catRes = await Api.get("/category");
        const categories = catRes.data.records || [];
        const currentCategory = categories.find(
          (cat) => cat._id === categoryId,
        );

        if (currentCategory) {
          setCategoryName(currentCategory.name);
        }

        // Fetch all posts and filter by category
        const postsRes = await Api.get("/post");
        const allPosts = postsRes.data.records || [];
        const categoryPosts = allPosts.filter(
          (post) => post.category?._id === categoryId,
        );

        setPosts(categoryPosts);
      } catch (err) {
        console.error("Error fetching category posts:", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    if (categoryId) {
      fetchCategoryData();
    }
  }, [categoryId]);

  const removePost = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await Api.delete(`/post/${id}`);
        setPosts(posts.filter((post) => post._id !== id));
      } catch (err) {
        console.error("Error deleting post:", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="blog-container">
        <div className="loading-spinner">Loading posts...</div>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <div className="blog-header">
        <div>
          <NavLink to="/" className="back-link">
            ← Back to Dashboard
          </NavLink>
          <h1>📂 {categoryName || "Category"}</h1>
          <p className="category-posts-count">
            {posts.length} post{posts.length !== 1 ? "s" : ""}
          </p>
        </div>
        <NavLink className="btn btn-primary btn-lg" to="/addPost">
          + Write New Post
        </NavLink>
      </div>

      <div className="posts-grid">
        {posts && posts.length > 0 ? (
          posts.map((post, index) => (
            <div key={index} className="post-card">
              <div className="post-card-header">
                <h2 className="post-title">{post.post_title}</h2>
                <span className="post-category">
                  {post.category?.name || "Uncategorized"}
                </span>
              </div>
              <div className="post-meta">
                <span className="post-date">📅 {post.publish_date}</span>
                {post.author && (
                  <span className="post-author">✍️ {post.author}</span>
                )}
              </div>
              <div className="post-content-preview">
                {post.post_content
                  ? post.post_content.substring(0, 150) + "..."
                  : "No content"}
              </div>
              <div className="post-actions">
                <NavLink
                  className="btn btn-sm btn-info"
                  to={`/addPost/${post._id}`}
                >
                  Edit
                </NavLink>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removePost(post._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-posts">
            <p>
              No posts in this category yet.{" "}
              <NavLink to="/addPost">Create your first post</NavLink>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
