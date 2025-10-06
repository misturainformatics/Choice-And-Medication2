"use client";
import { useState } from "react";
import { newsItems } from "@/lib/data/news";
import { useRouter } from "next/navigation";
import { Search, Star } from "lucide-react";

export default function NewsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filteredNews = newsItems.filter((news) => {
    const matchesSearch =
      news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      news.body.toLowerCase().includes(searchQuery.toLowerCase());
    const isPublished = news.status === "published";
    return isPublished && matchesSearch && (showFeaturedOnly ? news.featured : true);
  });

  return (
    <div className="font-body text-gray-700 bg-secondary">
      {/* Hero Section */}
      <section className="py-20 text-white bg-primary">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Latest News & Updates</h1>
          <p className="text-lg max-w-3xl mx-auto text-lavender">
            Stay informed with the latest articles, research, and announcements
            from our team.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto flex justify-center items-center space-x-4">
          <div className="relative w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-primary"
            />
          </div>
          <button
            onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
            className={`flex items-center px-6 py-3 rounded-full font-bold transition-colors ${
              showFeaturedOnly
                ? "bg-yellow-400 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            <Star size={20} className="mr-2" />
            Featured
          </button>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <div
                key={news.id}
                onClick={() => router.push(`/news/${news.id}`)}
                className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500">
                      {new Date(news.date).toLocaleDateString()}
                    </span>
                    {news.featured && (
                      <span className="bg-yellow-400 text-white text-xs px-3 py-1 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-primary mb-2 font-heading">{news.title}</h2>
                  <p className="line-clamp-3 text-gray-600">
                    {news.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}