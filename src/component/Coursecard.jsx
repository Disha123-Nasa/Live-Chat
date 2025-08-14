import React from "react";
import "./CourseCard.css";

const CourseCard = () => {
  return (
    <div className="featured-section">
      {/* Featured Course Heading */}
      <h2 className="section-title">Featured course</h2>
      <p className="section-subtitle">
        Many learners enjoyed this highly rated course for its engaging content.
      </p>

      {/* Featured Course Card */}
      <div className="featured-course">
        <img
          src="https://i.ytimg.com/vi/9ahkvXrh3m0/sddefault.jpg"
          alt="Build Smarter Agents with Google ADK"
          className="course-thumb"
        />

        <div className="course-info">
          <h3>Master Agentic AI with Google ADK and MCP [2025]</h3>
          <p>
            Master autonomous AI agents with Google ADK & MCP: From basic tools to multi-agent systems
          </p>
          <p className="author">By Thiago Grabe</p>
          <p className="meta">
            Updated <strong>August 2025</strong> · 19.5 total hours · 196 lectures · Intermediate
          </p>

          <div className="rating">
            <span className="rating-score">5.0</span>
            <span className="stars">★★★★★</span>
            <span>(59)</span>
            <span className="new-badge">New</span>
          </div>

          <div className="price">
            ₹479 <span className="old-price">₹2,069</span>
          </div>
        </div>
      </div>

      {/* Popular Topics */}
      <div className="popular-topics">
        <h2>Popular topics</h2>
        <div className="topics-grid">
          <a href="#">AI Agents</a>
          <a href="#">Artificial Intelligence (AI)</a>
          <a href="#">Large Language Models (LLM)</a>
          <a href="#">Generative AI (GenAI)</a>
          <a href="#">Retrieval Augmented Generation (RAG)</a>
          <a href="#">Data Science</a>
          <a href="#">Machine Learning</a>
          <a href="#">Python</a>
          <a href="#">Deep Learning</a>
          <a href="#">LangChain</a>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
