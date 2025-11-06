
import React from 'react';
import { MOCK_COMMUNITY_POSTS } from '../constants';
import Card from './ui/Card';
import AskExpert from './AskExpert';

const Community: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-green-dark mb-6">Community Hub</h1>
      
      <AskExpert />

      <h2 className="text-2xl font-bold text-brand-green-dark mt-8 mb-4">Forum & Stories</h2>
      <div className="space-y-4">
        {MOCK_COMMUNITY_POSTS.map((post) => (
          <Card key={post.id} className="flex items-start space-x-4">
            <img src={post.avatar} alt={post.author} className="w-14 h-14 rounded-full" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-brand-brown-dark">{post.title}</h3>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    post.type === 'story' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                    {post.type}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-2">by {post.author}</p>
              <p className="text-brand-brown-dark">{post.content}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Community;
