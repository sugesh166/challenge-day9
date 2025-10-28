import React from "react";
import BlogPost from "./components/BlogPost";
import CommentSection from "./components/CommentSection";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
        <BlogPost />
        <CommentSection />
      </div>
    </div>
  );
}

export default App;
