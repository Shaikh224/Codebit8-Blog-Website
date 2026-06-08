import React, { useState, useRef } from 'react';
import Navbar from './Navbar';
import { storage, db } from '../components/firebase'; // Update the path as per your file structure
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import ReactQuill from 'react-quill'; // Import ReactQuill
import 'react-quill/dist/quill.snow.css'; // Import styles for ReactQuill
import Login from './Login'; // Import the new Login component
import { Helmet } from 'react-helmet'; // Import Helmet for managing meta tags

const modules = {
  toolbar: [
    [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'color': [] }, { 'background': [] }],
    ['link', 'image'],
    [{ 'align': [] }],
    ['clean']  // Remove formatting button
  ]
};

const formats = [
  'header', 'font', 'list', 'bullet',
  'bold', 'italic', 'underline', 'strike',
  'color', 'background', 'link', 'image', 'align'
];

export default function EditorPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [userUID, setUserUID] = useState('');

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [bannerImage, setBannerImage] = useState(null);
  const [additionalImages, setAdditionalImages] = useState([]);
  const [publishedDate, setPublishedDate] = useState('');
  const [category, setCategory] = useState('');
  const [keywords, setKeywords] = useState('');
  const [description, setDescription] = useState('');
  const contentTextareaRef = useRef(null); // Ref for content textarea

  const handleTitleChange = (e) => setTitle(e.target.value);
  const handleContentChange = (value) => setContent(value); // Update content using ReactQuill
  const handlePublishedDateChange = (e) => setPublishedDate(e.target.value);
  const handleCategoryChange = (e) => setCategory(e.target.value);
  const handleKeywordsChange = (e) => setKeywords(e.target.value);
  const handleDescriptionChange = (e) => setDescription(e.target.value);

  const handleBannerImageChange = (e) => {
    const file = e.target.files[0];
    setBannerImage(file);
  };

  const handleAdditionalImagesChange = (e) => {
    const files = Array.from(e.target.files);
    setAdditionalImages([...additionalImages, ...files]);
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric characters with hyphens
      .replace(/(^-|-$)+/g, '');   // Remove leading or trailing hyphens
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Verify if the user has the correct UID
      if (userUID) {
        // Generate slug
        const slug = generateSlug(title);

        // Upload banner image to Firebase Storage
        let bannerImageUrl = '';
        if (bannerImage) {
          const bannerImageRef = ref(storage, `images/${bannerImage.name}`);
          await uploadBytes(bannerImageRef, bannerImage);
          bannerImageUrl = await getDownloadURL(bannerImageRef);
        }

        // Upload additional images to Firebase Storage
        const uploadedImageUrls = await Promise.all(
          additionalImages.map(async (image) => {
            const imageRef = ref(storage, `images/${image.name}`);
            await uploadBytes(imageRef, image);
            return await getDownloadURL(imageRef);
          })
        );

        // Replace image placeholders in content with actual URLs
        let updatedContent = content;
        uploadedImageUrls.forEach((imageUrl, index) => {
          updatedContent = updatedContent.replace(`[UPLOAD_IMAGE_${index}]`, `![Image Description](${imageUrl})`);
        });

        // Add blog post data to Firestore
        await addDoc(collection(db, 'posts'), {
          title,
          slug,
          content: updatedContent,
          bannerImageUrl,
          publishedDate,
          category,
          keywords,
          description,
          createdAt: new Date(),
        });

        // Reset form after successful submission
        setTitle('');
        setContent('');
        setBannerImage(null);
        setAdditionalImages([]);
        setPublishedDate('');
        setCategory('');
        setKeywords('');
        setDescription('');

        alert('Blog post submitted successfully!');
      } else {
        alert('Unauthorized user.');
      }
    } catch (error) {
      console.error("Error adding document: ", error);
      alert('Failed to submit blog post. Please try again.');
    }
  };

  const insertImageInContent = async (e) => {
    const file = e.target.files[0];

    try {
      const imageRef = ref(storage, `images/${file.name}`);
      await uploadBytes(imageRef, file);
      const imageUrl = await getDownloadURL(imageRef);

      // Get current Quill instance
      const quill = contentTextareaRef.current.getEditor();
      const range = quill.getSelection(); // Get current selection
      if (range) {
        // Insert image at current cursor position
        quill.insertEmbed(range.index, 'image', imageUrl);
        quill.setSelection(range.index + 1); // Move cursor to next position after the inserted image
      } else {
        // If no selection, append image at the end
        setContent(`${content || ''}\n![Image Description](${imageUrl})`);
      }

      setAdditionalImages([...additionalImages, file]); // Store the file for future upload
    } catch (error) {
      console.error("Error uploading image:", error);
      alert('Failed to upload image. Please try again.');
    }
  };

  const handleLoginSuccess = (uid) => {
    setAuthenticated(true);
    setUserUID(uid);
  };

  if (!authenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <Helmet>
        <title>{title || 'Editor Page'}</title>
        <meta name="description" content={description || 'Write and submit your blog posts here.'} />
        <meta name="keywords" content={keywords} />
      </Helmet>
      <Navbar />
      <div className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <form onSubmit={handleSubmit} className="space-y-8 p-8">
              <h2 className="text-2xl font-bold text-gray-900">Write Your Blog Post</h2>
              {/* Title input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="title" className="text-lg font-medium text-gray-900">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              {/* Content input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="content" className="text-lg font-medium text-gray-900">
                  Content
                </label>
                <ReactQuill
                  ref={contentTextareaRef}
                  value={content}
                  onChange={handleContentChange}
                  modules={modules}
                  formats={formats}
                  className="border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={insertImageInContent}
                  className="mt-2"
                />
              </div>
              {/* Published Date input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="publishedDate" className="text-lg font-medium text-gray-900">
                  Published Date
                </label>
                <input
                  id="publishedDate"
                  type="date"
                  value={publishedDate}
                  onChange={handlePublishedDateChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              {/* Category input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="category" className="text-lg font-medium text-gray-900">
                  Category
                </label>
                <input
                  id="category"
                  type="text"
                  value={category}
                  onChange={handleCategoryChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              {/* Keywords input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="keywords" className="text-lg font-medium text-gray-900">
                  Keywords
                </label>
                <input
                  id="keywords"
                  type="text"
                  value={keywords}
                  onChange={handleKeywordsChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                  placeholder="Enter keywords separated by commas"
                />
              </div>
              {/* Description input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="description" className="text-lg font-medium text-gray-900">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={handleDescriptionChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                  rows="4"
                  placeholder="Enter a brief description of your blog post"
                />
              </div>
              {/* Banner image input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="bannerImage" className="text-lg font-medium text-gray-900">
                  Banner Image
                </label>
                <input
                  id="bannerImage"
                  type="file"
                  accept="image/*"
                  onChange={handleBannerImageChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              {/* Additional images input */}
              <div className="flex flex-col space-y-4">
                <label htmlFor="additionalImages" className="text-lg font-medium text-gray-900">
                  Additional Images
                </label>
                <input
                  id="additionalImages"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAdditionalImagesChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              {/* Submit button */}
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
