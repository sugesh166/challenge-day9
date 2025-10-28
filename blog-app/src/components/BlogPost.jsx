import React from "react";

function BlogPost() {
  return (
    <div className="mb-8 bg-gray-200 ">
      <h1 className="text-3xl font-bold mb-3 ">The Future of Web Development</h1>
      <p className="text-gray-600 mb-2 " >
        Posted on <span className="font-medium">October 27, 2025</span> by{" "}
        <span className="font-medium">Sugesh</span>
      </p>
      <p className="text-gray-700 leading-relaxed">
        The world of web development is constantly evolving with new frameworks,
        tools, and technologies emerging every year. Developers are focusing
        more on performance, accessibility, and user experience. Frameworks like
        React, Vue, and Svelte continue to dominate the front-end scene, while
        backend solutions such as Node.js and serverless architectures are
        simplifying scalability and deployment.
      </p>
    </div>
  );
}

export default BlogPost;
