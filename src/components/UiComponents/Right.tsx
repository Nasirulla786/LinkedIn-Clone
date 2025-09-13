import React from "react";
import { MoreHorizontal } from "lucide-react";

const newsData = [
  { title: "AI is reshaping jobs", time: "1h ago", readers: "12,345 readers" },
  { title: "Startups raise record funding", time: "2h ago", readers: "9,876 readers" },
  { title: "Remote work trends in 2025", time: "3h ago", readers: "7,432 readers" },
  { title: "Cloud computing at scale", time: "5h ago", readers: "6,210 readers" },
  { title: "Green energy investments rise", time: "8h ago", readers: "5,678 readers" },
];

const Right = () => {
  return (
    <aside className="hidden lg:block w-[400px] p-4">
      <div className="bg-white rounded-2xl shadow-sm p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-800 text-lg">
            LinkedIn News
          </h2>
          <MoreHorizontal className="w-5 h-5 text-gray-500 cursor-pointer" />
        </div>

        {/* News List */}
        <ul className="space-y-3">
          {newsData.map((news, index) => (
            <li key={index} className="cursor-pointer">
              <p className="text-sm font-medium text-gray-900 hover:underline">
                {news.title}
              </p>
              <span className="text-xs text-gray-500">
                {news.time} • {news.readers}
              </span>
            </li>
          ))}
        </ul>

        {/* Show More */}
        <button className="text-sm text-blue-600 font-semibold mt-3 hover:underline">
          Show more
        </button>
      </div>
    </aside>
  );
};

export default Right;
