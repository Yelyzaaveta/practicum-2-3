"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAPI } from "@/app/lib/api";

interface Article {
  id: number;
  attributes: {
    title: string;
    description: string;
    slug: string;
    category: string;
    publishedAt: string;
  };
}

export default function ContentPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadArticles();
  }, [search, page]);

  const loadArticles = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        "pagination[pageSize]": "10",
        "pagination[page]": page.toString(),
        ...(search && {
          "filters[title][$contains]": search,
        }),
      });

      const res = await fetchAPI(`/articles?${params}`);
      const data = await res.json();

      setArticles(data.data || []);
      if (data.meta?.pagination) {
        setTotalPages(data.meta.pagination.pageCount);
      }
    } catch (err) {
      console.error("Failed to load articles:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content</h1>
          <Link
            href="/dashboard/content/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            New Article
          </Link>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : articles.length === 0 ? (
          <div className="text-center text-gray-500">No articles found</div>
        ) : (
          <>
            <div className="space-y-4">
              {articles.map((article) => (
                <div key={article.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                  <h2 className="text-xl font-semibold mb-2">
                    {article.attributes.title}
                  </h2>
                  <p className="text-gray-600 mb-2">
                    {article.attributes.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {article.attributes.category}
                    </span>
                    <Link
                      href={`/dashboard/content/${article.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
