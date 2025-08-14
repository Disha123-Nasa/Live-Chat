import React, { useState } from "react";
import Card from "../component/Card";
import "./Course.css";
import * as images from "../assets/images";

const coursesData = [
  {
    id: 1,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdmVF1QrSdtfjLNwVwa2Vw_-WDpML9C2Momw&s",
    title: "Mastering Python Programming",
    subtitle: "From basics to advanced projects in python",
    rating: 4.8,
    reviews: 2345,
    price: 12.99,
    oldPrice: 89.99,
  },
  {
    id: 2,
    image: images.fullstack,
    title: "Java Full-Stack Development",
    subtitle: "Build powerful web apps using Java, Spring Boot & React",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 3,
    image: images.uiux,
    title: "UI/UX Design Essentials",
    subtitle: "Design stunning and user-friendly digital experiences",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 4,
    image: images.flutter,
    title: "Mobile App Development with Flutter",
    subtitle: "Create Android & iOS apps with a single codebase",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 5,
    image: images.cybersecurity,
    title: "Cybersecurity & Ethical Hacking",
    subtitle: "Protect systems and networks like a pro",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 6,
    image: images.ds,
    title: "Data Science and Machine Learning",
    subtitle: "Analyze, predict, and innovate with AI",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 7,
    image: images.video,
    title: "Video Editing with Premiere Pro",
    subtitle: "Create cinematic videos and professional edits",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 8,
    image: images.digital,
    title: "Digital Marketing Mastery",
    subtitle: "SEO, social media, and ads that actually work",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 9,
    image: images.photo,
    title: "Photography for Beginners",
    subtitle: "Capture the world through your lens",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 10,
    image: images.cloud,
    title: "Cloud Computing with AWS",
    subtitle: "Master Course: English Grammar, English Speaking",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 11,
    image: images.cloud,
    title: "Cloud Computing with AWS",
    subtitle: "Master Course: English Grammar, English Speaking",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
  {
    id: 12,
    image: images.cloud,
    title: "Cloud Computing with AWS",
    subtitle: "Master Course: English Grammar, English Speaking",
    rating: 4.7,
    reviews: 1250,
    price: 15.99,
    oldPrice: 89.99,
  },
];

function Course() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${searchTerm}`);
  };

  const filteredCourses = coursesData.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="course-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">GrowFast</div>

        <div className="nav-search">
          <input
            type="text"
            placeholder="Search for anything"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        <div className="nav-login">
          <button className="login-btn">Login</button>
        </div>
      </nav>

      {/* Category Navigation Bar */}
      <div className="category-bar">
        <a href="#">Development</a>
        <a href="#">Web Development</a>
        <a href="#">Data Science</a>
        <a href="#">Mobile Development</a>
        <a href="#">Programming Languages</a>
        <a href="#">Game Development</a>
        <a href="#">Database Design & Development</a>
        <a href="#">Software Testing</a>
      </div>

      {/* Course grid */}
      <div className="course-list">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <Card
              key={course.id}
              {...course}
              reviews={course.reviews.toLocaleString()} // Format with commas
            />
          ))
        ) : (
          <p>No courses found</p>
        )}
      </div>
    </div>
  );
}

export default Course;
