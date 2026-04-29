import React, { useState } from 'react';
import { 
  Home, 
  List, 
  Edit3, 
  Users, 
  Bell, 
  Search, 
  Globe, 
  ChevronDown, 
  MoreHorizontal,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share,
  Plus
} from 'lucide-react';
import './App.css';

const Navbar = () => (
  <div className="bg-white shadow sticky top-0 z-50">
    <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-2">
      <div className="flex items-center space-x-6">
        <h1 className="text-red-700 text-3xl font-bold font-serif cursor-pointer">Quora</h1>
        <div className="flex space-x-5 text-gray-500">
          <div className="relative group cursor-pointer text-red-700 border-b-2 border-red-700 pb-1 flex items-center justify-center w-8">
            <Home className="w-7 h-7" />
          </div>
          <div className="relative group cursor-pointer hover:bg-gray-100 p-1 rounded flex items-center justify-center w-10">
            <List className="w-7 h-7" />
          </div>
          <div className="relative group cursor-pointer hover:bg-gray-100 p-1 rounded flex items-center justify-center w-10">
            <Edit3 className="w-6 h-6" />
          </div>
          <div className="relative group cursor-pointer hover:bg-gray-100 p-1 rounded flex items-center justify-center w-10">
            <Users className="w-6 h-6" />
          </div>
          <div className="relative group cursor-pointer hover:bg-gray-100 p-1 rounded flex items-center justify-center w-10">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 flex-1 justify-center ml-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Quora" 
            className="w-full bg-gray-100 border border-gray-300 text-sm rounded hover:bg-white hover:border-blue-400 focus:bg-white focus:border-blue-500 focus:outline-none py-1.5 pl-9 pr-4 transition-colors"
          />
        </div>
        <button className="bg-white border border-gray-300 text-gray-600 text-sm font-medium py-1.5 px-3 rounded-full hover:bg-gray-50 transition-colors hidden sm:block">
          Narayan Rungta
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 bg-blue-500 text-white flex items-center justify-center rounded-full font-bold cursor-pointer">
          J
        </div>
        <Globe className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
        <button className="bg-red-700 hover:bg-red-800 text-white text-sm font-medium py-1.5 px-4 rounded-full flex items-center">
          Add question
          <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  </div>
);

const SidebarSpace = ({ icon, title }) => (
  <div className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded cursor-pointer transition-colors">
    <div className="w-6 h-6 rounded flex items-center justify-center overflow-hidden bg-gray-200">
      {icon ? <img src={icon} alt={title} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gray-300" />}
    </div>
    <span className="text-sm text-gray-600 font-medium truncate">{title}</span>
  </div>
);

const PostBox = () => (
  <div className="bg-white border border-gray-300 rounded p-4 mb-4">
    <div className="flex items-center space-x-2 mb-3">
      <div className="w-8 h-8 bg-blue-500 text-white flex items-center justify-center rounded-full font-bold">
        J
      </div>
      <input 
        type="text" 
        placeholder="What do you want to ask or share?" 
        className="flex-1 bg-gray-100 border border-gray-200 rounded-full py-1.5 px-4 text-sm hover:bg-gray-200 cursor-text focus:outline-none"
      />
    </div>
    <div className="flex justify-between mt-2">
      <button className="flex items-center justify-center space-x-2 flex-1 text-gray-500 hover:bg-gray-100 rounded-full py-1.5 transition-colors">
        <Search className="w-5 h-5" />
        <span className="font-semibold text-sm">Ask</span>
      </button>
      <div className="w-px h-6 bg-gray-300 mx-2 self-center"></div>
      <button className="flex items-center justify-center space-x-2 flex-1 text-gray-500 hover:bg-gray-100 rounded-full py-1.5 transition-colors">
        <Edit3 className="w-5 h-5" />
        <span className="font-semibold text-sm">Answer</span>
      </button>
      <div className="w-px h-6 bg-gray-300 mx-2 self-center"></div>
      <button className="flex items-center justify-center space-x-2 flex-1 text-gray-500 hover:bg-gray-100 rounded-full py-1.5 transition-colors">
        <Edit3 className="w-5 h-5" />
        <span className="font-semibold text-sm">Post</span>
      </button>
    </div>
  </div>
);

const FeedPost = ({ post }) => {
  const [upvotes, setUpvotes] = useState(post.upvotes);
  const [upvoted, setUpvoted] = useState(false);

  const handleUpvote = () => {
    if (upvoted) {
      setUpvotes(upvotes - 1);
      setUpvoted(false);
    } else {
      setUpvotes(upvotes + 1);
      setUpvoted(true);
    }
  };

  return (
    <div className="bg-white border border-gray-300 rounded p-4 mb-4">
      {post.space && (
        <div className="flex items-center space-x-2 mb-2 text-xs text-gray-500">
          <div className="font-bold text-gray-700 hover:underline cursor-pointer">{post.space}</div>
          <span>·</span>
          <span>Posted by {post.author}</span>
          <span>·</span>
          <span>{post.time}</span>
        </div>
      )}
      
      {!post.space && (
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-9 h-9 bg-gray-300 rounded-full overflow-hidden flex-shrink-0">
            {post.authorImage ? (
              <img src={post.authorImage} alt={post.author} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                {post.author[0]}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-[13px] hover:underline cursor-pointer">{post.author}</span>
              <span className="text-blue-500 text-[13px] hover:underline cursor-pointer">· Follow</span>
            </div>
            <div className="text-gray-500 text-xs">
              {post.authorCredentials} · {post.time}
            </div>
          </div>
        </div>
      )}

      <h2 className="font-bold text-lg mb-2 text-[#282829] cursor-pointer hover:underline leading-tight">
        {post.question}
      </h2>
      
      <p className="text-[15px] text-[#282829] leading-relaxed mb-3 font-serif">
        {post.content}
      </p>

      {post.image && (
        <div className="mb-3 rounded overflow-hidden max-h-96 bg-gray-100 border border-gray-100">
          <img src={post.image} alt="Post content" className="w-full object-cover" />
        </div>
      )}

      <div className="flex items-center justify-between mt-3 text-gray-500 text-sm">
        <div className="flex items-center space-x-2">
          <div className="flex bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <button 
              onClick={handleUpvote}
              className={`flex items-center space-x-1.5 px-3 py-1.5 hover:bg-gray-200 transition-colors ${upvoted ? 'text-blue-600' : ''}`}
            >
              <ThumbsUp className={`w-4 h-4 ${upvoted ? 'fill-current' : ''}`} />
              <span className="font-medium">Upvote · {upvotes}</span>
            </button>
            <div className="w-px bg-gray-300 my-1.5"></div>
            <button className="px-3 py-1.5 hover:bg-gray-200 transition-colors">
              <ThumbsDown className="w-4 h-4" />
            </button>
          </div>
          
          <button className="flex items-center space-x-1.5 px-3 py-1.5 hover:bg-gray-100 rounded-full transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span>{post.comments}</span>
          </button>
          
          <button className="flex items-center space-x-1.5 px-3 py-1.5 hover:bg-gray-100 rounded-full transition-colors">
            <Share className="w-4 h-4" />
            <span>{post.shares}</span>
          </button>
        </div>
        
        <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const mockPosts = [
  {
    id: 1,
    author: "Alex Morgan",
    authorCredentials: "Senior Software Engineer at Google (2018-present)",
    time: "2h ago",
    question: "What is the most elegant line of code you have ever seen?",
    content: "The most elegant piece of code I've encountered is the fast inverse square root from Quake III Arena. It looks like black magic, utilizing bitwise operations to compute a highly accurate approximation of 1/sqrt(x) much faster than traditional floating-point operations. The comment 'what the f***?' on the magic number line is legendary.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    upvotes: 4321,
    comments: 142,
    shares: 56
  },
  {
    id: 2,
    space: "Psychology Everyday",
    author: "Dr. Sarah Jenkins",
    time: "5h ago",
    question: "Why do we procrastinate even when we know it will stress us out later?",
    content: "Procrastination isn't a time management problem; it's an emotion regulation problem. We avoid tasks because they trigger negative emotions like anxiety, boredom, or self-doubt. By putting off the task, we get a temporary mood repair. Our brains are wired to prioritize short-term relief over long-term well-being.",
    upvotes: 890,
    comments: 45,
    shares: 12
  },
  {
    id: 3,
    author: "David Chen",
    authorCredentials: "Avid traveler, visited 40+ countries",
    time: "12h ago",
    question: "What is a 'hidden gem' travel destination most people don't know about?",
    content: "Oman is incredibly underrated. While Dubai gets all the attention, Oman offers breathtaking landscapes like Wadi Shab, stunning architecture in Muscat, and some of the most hospitable people I've ever met. It feels very authentic and less commercialized than its neighbors.",
    image: "https://images.unsplash.com/photo-1549488344-c10ba51ceaf8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    upvotes: 2154,
    comments: 89,
    shares: 304
  }
];

function App() {
  return (
    <div className="min-h-screen bg-[#f1f2f2]">
      <Navbar />
      
      <div className="max-w-6xl mx-auto flex px-4 py-6 gap-6">
        {/* Left Sidebar */}
        <div className="w-1/6 hidden md:block flex-shrink-0">
          <div className="sticky top-20 space-y-1">
            <div className="flex items-center space-x-2 p-2 hover:bg-gray-200 bg-gray-200 rounded cursor-pointer transition-colors mb-2">
              <Plus className="w-6 h-6 p-1 bg-gray-300 rounded" />
              <span className="text-sm text-gray-700 font-medium">Create Space</span>
            </div>
            <SidebarSpace title="Technology Trends" icon="https://images.unsplash.com/photo-1518770660439-4636190af475?w=50&h=50&fit=crop" />
            <SidebarSpace title="Psychology Everyday" icon="https://images.unsplash.com/photo-1559648939-f9f30248cb96?w=50&h=50&fit=crop" />
            <SidebarSpace title="History In Pictures" icon="https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=50&h=50&fit=crop" />
            <SidebarSpace title="Startups & Founders" icon="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=50&h=50&fit=crop" />
            <SidebarSpace title="Science of Sleep" icon="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=50&h=50&fit=crop" />
            <div className="mt-4 pt-4 border-t border-gray-300">
              <div className="text-xs text-gray-500 space-x-2">
                <a href="#" className="hover:underline">About</a>
                <span>·</span>
                <a href="#" className="hover:underline">Careers</a>
                <span>·</span>
                <a href="#" className="hover:underline">Terms</a>
                <span>·</span>
                <a href="#" className="hover:underline">Privacy</a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="flex-1 max-w-2xl min-w-0">
          <PostBox />
          <div className="space-y-4">
            {mockPosts.map(post => (
              <FeedPost key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-1/4 hidden lg:block flex-shrink-0">
          <div className="sticky top-20">
            <div className="bg-white border border-gray-300 rounded p-4 mb-4">
              <div className="text-gray-500 font-medium mb-2 pb-2 border-b border-gray-100">Spaces to follow</div>
              
              <div className="space-y-4 mt-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <img src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=50&h=50&fit=crop" alt="Matrix" className="w-8 h-8 rounded" />
                    <div>
                      <div className="text-sm font-bold text-gray-800 hover:underline cursor-pointer">Programmers Life</div>
                      <div className="text-xs text-gray-500">2.5M followers</div>
                    </div>
                  </div>
                  <button className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full hover:bg-gray-200 font-medium">Follow</button>
                </div>
                
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=50&h=50&fit=crop" alt="Architecture" className="w-8 h-8 rounded" />
                    <div>
                      <div className="text-sm font-bold text-gray-800 hover:underline cursor-pointer">Modern Architecture</div>
                      <div className="text-xs text-gray-500">800K followers</div>
                    </div>
                  </div>
                  <button className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full hover:bg-gray-200 font-medium">Follow</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
