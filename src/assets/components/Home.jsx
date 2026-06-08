import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navbar from './Navbar';
import sanitizeHtml from 'sanitize-html';
import { db } from '../components/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(9);
  const [totalPosts, setTotalPosts] = useState(0);
  const GTM_ID = 'G-QCLH7VNQMT';

  React.useEffect(() => {
    // Add GTM Head Code Snippet
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);

    // Add GTM NoScript Code Snippet
    const noscript = document.createElement('noscript');
    noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}"
    height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
    document.body.insertBefore(noscript, document.body.firstChild);
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const postsCollection = collection(db, 'posts');
        const q = query(postsCollection, orderBy('publishedDate', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedPosts = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            bannerImageAlt: data.bannerImageAlt ? data.bannerImageAlt : `Banner image for the blog post titled "${data.title}"`
          };
        });
        setPosts(fetchedPosts);
        setTotalPosts(fetchedPosts.length);
        setLatestPosts(fetchedPosts.slice(0, 3));
        setFilteredPosts(fetchedPosts.slice(0, postsPerPage));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching posts: ', error);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    setFilteredPosts(posts.slice(startIndex, endIndex));
  }, [currentPage, posts, postsPerPage]);

  useEffect(() => {
    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredPosts(filtered.slice(0, postsPerPage));
    setTotalPosts(filtered.length);
    setCurrentPage(1); // Reset to first page on search
  }, [searchQuery, posts, postsPerPage]);

  return (
    <>
      <Helmet>
        <title>CodeBit8 Blog-Home | Latest Coding, Tech, and AI Insights</title>
        <meta name="description" content="Explore the latest blogs on coding, technology, and AI. Stay updated with our most recent posts and search for topics of interest." />
        <meta name="keywords" content="coding, technology, AI, artificial intelligence, tech blogs, programming tutorials, latest tech news, blog, blog posts" />
        <link rel="canonical" href="https://codebit8.com/" />
        <meta property="og:title" content="CodeBit8 Blog-Home" />
        <meta property="og:description" content="Explore the latest blogs on coding, technology, and AI. Stay updated with our most recent posts and search for topics of interest." />
        <meta property="og:image" content="https://codebit8.com/assets/logo1-D3SGpEC3.png" />
        <meta property="og:url" content="https://codebit8.com/" />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">
          {`
            {
              "@context": "http://schema.org",
              "@type": "Blog",
              "url": "https://codebit8.com/",
              "name": "CodeBit8 Blog",
              "description": "Latest Coding, Tech, and AI Insights",
              "publisher": {
                "@type": "Organization",
                "name": "CodeBit8",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://codebit8.com/assets/logo1-D3SGpEC3.png"
                }
              },
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://codebit8.com/"
              }
            }
          `}
        </script>
      </Helmet>
      <Navbar />
      {loading ? (
        <div className='flex justify-center items-center h-screen bg-white dark:invert'>
          <span className='sr-only'>Loading...</span>
          <div className='h-8 w-8 bg-green-500 rounded-full animate-bounce mr-2' style={{ animationDelay: '-0.3s' }}></div>
          <div className='h-8 w-8 bg-green-500 rounded-full animate-bounce mr-2' style={{ animationDelay: '-0.15s' }}></div>
          <div className='h-8 w-8 bg-green-500 rounded-full animate-bounce'></div>
        </div>
      ) : (
        <main className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <header className="mx-auto max-w-2xl lg:mx-0">
              <h1 className="text-2xl font-bold tracking-tight text-green-600 sm:text-4xl">From the Blog</h1>
              <p className="mt-2 text-m leading-8 text-gray-600">
                Explore the latest blogs on coding, technology, and AI. Stay updated with our most recent posts.
              </p>
            </header>
            
            <div className="mx-auto max-w-2xl lg:mx-0 mt-6">
              <input 
                type="text" 
                placeholder="Search blogs..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-label="Search blogs"
              />
            </div>

            <section className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <article key={post.id} className="relative bg-white rounded-lg overflow-hidden shadow-md flex flex-col">
                  <div className="relative h-64 object-fill overflow-hidden">
                    <img
                      src={post.bannerImageUrl}
                      alt={post.bannerImageAlt || `Banner image for the blog post titled "${post.title}"`}  // Correct alt text
                      width="100%"
                      height="100%"
                      className="w-full h-full object-fill"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-x-4 text-xs">
                      <time dateTime={post.publishedDate} className="text-gray-500">
                        {new Date(post.publishedDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </time>
                      <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600">
                        {post.category}
                      </span>
                      {latestPosts.findIndex(latestPost => latestPost.id === post.id) !== -1 && (
                        <span className="ml-2  bg-green-600 text-white px-2 py-1 text-xs rounded-full font-semibold tracking-wide">
                          Latest
                        </span>
                      )}
                    </div>
                    <div className="group relative mt-4 flex-grow">
                      <h2 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                        <Link to={`/blog/${post.slug}`}>
                          <span className="absolute inset-0" />
                          {post.title}
                        </Link>
                      </h2>
                      <p 
                        className="mt-2 text-sm leading-6 text-gray-600 line-clamp-3"
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.excerpt) }} 
                      />
                    </div>
                    <div className="mt-4">
                      <Link 
                        to={`/blog/${post.slug}`}
                        className="text-green-600 hover:text-green-800 font-medium flex items-center"
                      >
                        Continue Reading
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 ml-1">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          </div>

          <div className="flex justify-center items-center mt-8">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`mr-2 ${currentPage === 1 ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'} text-white py-2 px-4 rounded-lg`}
            >
              Back
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalPosts / postsPerPage)))}
              disabled={currentPage === Math.ceil(totalPosts / postsPerPage)}
              className={`ml-2 ${currentPage === Math.ceil(totalPosts / postsPerPage) ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'} text-white py-2 px-4 rounded-lg`}
            >
              Next
            </button>
          </div>
        </main>
      )}
    </>
  );
}
