import React, { useState } from "react";

function CommentSection() {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || text.trim() === "") return;

    const newComment = {
      id: Date.now(),
      name,
      text,
      date: new Date().toLocaleString(),
    };

    setComments([newComment, ...comments]);
    setName("");
    setText("");
  };

  return (
    <div className="border-t pt-6">
      <h2 className="text-2xl font-semibold mb-4">Comments</h2>

      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded p-2 mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Write a comment..."
          className="w-full border rounded p-2 mb-3 h-24"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Post Comment
        </button>
      </form>

      {comments.length === 0 ? (
        <p className="text-gray-500">No comments yet. Be the first to comment!</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="border-b pb-2">
              <p className="font-semibold">{c.name}</p>
              <p className="text-gray-700">{c.text}</p>
              <p className="text-sm text-gray-500">{c.date}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CommentSection;
