
import GoBack from '@/components/GoBack';
import { newsItems } from '@/lib/data/news';

import { notFound } from 'next/navigation';

export default async function NewsItemPage({ params }: { params: Promise<{ id: string }> }) {
    const newsId = (await params).id
    const newsItem = newsItems.find(item => item.id === parseInt(newsId));

    if (!newsItem || newsItem.status !== 'published') {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <GoBack title="News" />

            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
                <h1 className="text-3xl font-bold mb-4">{newsItem.title}</h1>
                <div className="flex items-center gap-4 mb-6">
                    <span className="text-gray-500">
                        {new Date(newsItem.date).toLocaleDateString()}
                    </span>
                    {newsItem.featured && (
                        <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                            Featured
                        </span>
                    )}
                </div>
                <p className="text-gray-700 leading-relaxed">{newsItem.body}</p>
            </div>
        </div>
    );
}