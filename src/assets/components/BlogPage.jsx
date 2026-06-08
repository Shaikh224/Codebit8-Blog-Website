import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import { db } from '../components/firebase';
import { collection, getDocs, query, orderBy, where, limit } from 'firebase/firestore';
import { Helmet } from 'react-helmet';

export default function BlogPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [latestBlogs, setLatestBlogs] = useState([]);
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
    window.scrollTo(0, 0);  // Scroll to top on route change

    const fetchPost = async () => {
      try {
        const q = query(collection(db, 'posts'), where('slug', '==', slug));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const postData = querySnapshot.docs[0].data();
          setPost(postData);
        } else {
          console.error('No such document!');
        }
      } catch (error) {
        console.error('Error fetching document:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchLatestBlogs = async () => {
      try {
        const q = query(collection(db, 'posts'), orderBy('publishedDate', 'desc'), limit(3));
        const querySnapshot = await getDocs(q);
        const latestBlogsData = querySnapshot.docs
          .filter(doc => doc.data().slug !== slug) // Exclude current blog
          .map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
        setLatestBlogs(latestBlogsData);
      } catch (error) {
        console.error('Error fetching latest blogs:', error);
      }
    };

    fetchPost();
    fetchLatestBlogs();
  }, [slug]);

  if (loading) {
    return (
      <div className='flex justify-center items-center h-screen bg-white dark:invert'>
        <span className='sr-only'>Loading...</span>
        <div className='h-8 w-8 bg-green-500 rounded-full animate-bounce mr-2' style={{ animationDelay: '-0.3s' }}></div>
        <div className='h-8 w-8 bg-green-500 rounded-full animate-bounce mr-2' style={{ animationDelay: '-0.15s' }}></div>
        <div className='h-8 w-8 bg-green-500 rounded-full animate-bounce'></div>
      </div>
    );
  }

  if (!post) {
    return <div className="text-center mt-8">Post not found</div>; // Handle case where post is not found
  }

  // Function to render content with embedded images
  const renderContentWithImages = () => {
    let contentWithImages = post.content;

    // Regular expression to find image placeholders in the content
    const imageRegex = /\!\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

    // Replace image placeholders with actual <img> tags
    contentWithImages = contentWithImages.replace(imageRegex, (match, alt, url) => {
      return `<img src="${url}" alt="${alt}" class="w-full h-auto rounded-lg shadow-md" />`;
    });

    return { __html: contentWithImages };
  };

  // Use description and keywords from the post or fallback values
  const description = post.description || post.content.slice(0, 150) + '...';
  const keywords = post.keywords || 'AI,Artificial intelligence,Computer science,programming,tech, Web Development, Blog';

  return (
    <>
      <Helmet>
        <title>{post.title} - CodeBit8 Blog</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={post.bannerImageUrl} />
        <meta property="og:url" content={`https://codebit8.com/blog/${post.slug}`} />
        <meta property="og:type" content="article" />
        <link rel="canonical" href={`https://codebit8.com/blog/${post.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Article",
            "headline": post.title,
            "description":description,
            "image": post.bannerImageUrl,
            "author": {
              "@type": "Person",
              "name": "CodeBit8"
            },
            "publisher": {
              "@type": "Organization",
              "name": "CodeBit8",
              "logo": {
                "@type": "ImageObject",
                "url": "https://codebit8.com/logo.png"
              }
            },
            "datePublished": post.publishedDate,
            "url": `https://codebit8.com/blog/${post.slug}`
          })}
        </script>
      </Helmet>
      <Navbar />
      <div className="bg-white">
        <div className="relative w-full h-80 bg-white">
          <img
            src={post.bannerImageUrl}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover lg:max-w-6xl lg:max-h-96 mx-auto"
          />
        </div>
        <div className="max-w-3xl mx-auto p-6 sm:p-10 lg:px-8">
          <article>
            <header className="text-center">
              <div className="text-xs text-gray-500">
                <time dateTime={post.createdAt?.toDate()}>{post.publishedDate}</time>
                <span className="mx-1">•</span>
                <span className="text-indigo-600">{post.category}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                {post.title}
              </h1>
            </header>
            <div className="mt-8 text-lg text-gray-900 space-y-6 font-serif">
              <div dangerouslySetInnerHTML={renderContentWithImages()} />
            </div>
            {post.additionalImageUrls && (
              <div className="mt-10 mb-10 grid grid-cols-2 gap-4">
                {post.additionalImageUrls.map((imageUrl, index) => (
                  <img
                    key={index}
                    src={imageUrl}
                    alt={`Additional Image ${index + 1}`}
                    className="w-full h-auto"
                  />
                ))}
              </div>
            )}
          </article>
        </div>
      </div>

      {/* Read More Section */}
      <div className="bg-gray-100 py-10">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Latest Blogs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestBlogs.map(blog => (
              <article key={blog.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src={blog.bannerImageUrl} alt={blog.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-900">{blog.title}</h3>
                  <p className="mt-2 text-gray-700">{blog.publishedDate}</p>
                  <Link to={`/blog/${blog.slug}`} className="mt-4 block text-green-500 hover:underline" title={`Read more about ${blog.title}`}>Continue reading</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
