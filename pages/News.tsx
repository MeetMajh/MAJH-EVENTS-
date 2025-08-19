
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { NewsArticle } from '../types';
import Card from '../components/common/Card';

type NewsCategory = 'All' | 'eSports' | 'Sports';

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => (
    <Card className="overflow-hidden flex flex-col group">
        <div className="overflow-hidden">
            <img src={article.imageUrl} alt={article.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-4 flex-grow flex flex-col">
            <span className={`text-xs font-bold ${article.category === 'eSports' ? 'text-brand-accent' : 'text-yellow-400'}`}>{article.game || article.category}</span>
            <h3 className="text-md font-bold text-white mt-1 flex-grow group-hover:text-brand-accent transition-colors">{article.title}</h3>
            <div className="text-xs text-neutral-400 mt-4 flex justify-between">
                <span>{article.source}</span>
                <span>{article.publishedAt}</span>
            </div>
        </div>
    </Card>
);

const News: React.FC = () => {
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
    const [activeCategory, setActiveCategory] = useState<NewsCategory>('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        mockApi.fetchNews().then(data => {
            setArticles(data);
            setFilteredArticles(data);
            setLoading(false);
        });
    }, []);

    useEffect(() => {
        if (activeCategory === 'All') {
            setFilteredArticles(articles);
        } else {
            setFilteredArticles(articles.filter(a => a.category === activeCategory));
        }
    }, [activeCategory, articles]);

    const categories: NewsCategory[] = ['All', 'eSports', 'Sports'];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">News & Updates</h2>
            </div>
            
            <div className="flex space-x-2 p-1 bg-neutral-800 rounded-lg">
                {categories.map(cat => (
                   <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 text-sm font-semibold rounded-md flex-1 transition ${activeCategory === cat ? 'bg-brand-primary text-white' : 'text-neutral-300 hover:bg-neutral-700'}`}>
                       {cat}
                   </button>
                ))}
            </div>

            {loading ? (
                <p>Loading news...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredArticles.map(article => <NewsCard key={article.id} article={article} />)}
                </div>
            )}
        </div>
    );
};

export default News;
