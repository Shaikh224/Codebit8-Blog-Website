import React, { useState } from 'react';
import Navbar from './Navbar';

const AIApps = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const aiApps = [
    {
      category: 'Top Performing Apps',
      apps: [
        { name: 'ChatGPT', field: 'ChatBot', description: 'An AI model for generating human-like text responses.', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkjcFoADXGfO6r-rGC_LSR-dw_YmwoYjgjuQ&s' },
        { name: 'DALL-E', field: 'Image Generation', description: 'An AI model for generating images from text descriptions.', imageUrl: 'https://www.casosexitosos.com/wp-content/uploads/2023/06/logo_DALL-E-1024x626.png' },
        { name: 'Gemini', field: 'Chatbot', description: 'AI model for chat-based responses.', imageUrl: 'https://logowik.com/content/uploads/images/google-ai-gemini91216.logowik.com.webp' },
        { name: 'Claude AI', field: 'ChatBot', description: 'Large language model for generating text-based responses.', imageUrl: 'https://claude.ai/images/claude_ogimage.png' },
        { name: 'MidJourney', field: 'Image Generation', description: 'Generates images from natural language descriptions and texts.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Midjourney_Emblem.svg' },
        { name: 'Stable Diffusion', field: 'Image Generation', description: 'Generative AI model that produces unique photorealistic images from text and image prompts.', imageUrl: 'https://striking-kindness-e0d93214bb.media.strapiapp.com/Stable_Diffusion_logo_2b68efd6c7.png' },
      ],
    },
    {
      category: 'Coding',
      apps: [
        { name: 'Tabnine', field: 'Coding', description: 'AI-powered code completion tool that suggests the most suitable lines of code completion based on the context of what the developer writes.', imageUrl: 'https://lh3.googleusercontent.com/fBLlbhOne9b2NqulhKSkw5iMVp_oMsSE_IUqhG3AUhUdplft9VMWZxC76IcPqR8KZqteuSRaOA30RUsemN2b' },
        { name: ' GitHub Copilot', field: 'Coding', description: 'This tool primarily helps developers auto-complete their code in the IDE, similar to Tabnine.', imageUrl: 'https://plugins.jetbrains.com/files/17718/567665/icon/pluginIcon.png' },
      ],
    },
    {
      category: 'Content Creation',
      apps: [
        { name: 'Jasper AI', field: 'Content Creation', description: 'AI tool designed for personal users and businesses for creating content.', imageUrl: 'https://store-images.s-microsoft.com/image/apps.47595.9a5b943f-887a-4fe7-b1c6-d44a90c658fe.31db5641-66e6-4f64-9ab4-2a3ba66c2d73.9653c625-a855-4a91-bc32-ab984fa9bd91.png' },
        { name: 'Copy AI', field: 'Content Creation', description: 'AI tool with content creation and plagarism checker', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRynE3vtgRX83nHPtEp_p_pLr28FqK8JbuuwuzTB0pBuyZ77GdIVEJTV5iLvspWqGsKZW4&usqp=CAU' },
      ],
    },
    {
      category: 'LLM (Large Language Models)',
      apps: [
        { name: 'ChatGPT', field: 'ChatBot', description: 'An AI model for generating human-like text responses.', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkjcFoADXGfO6r-rGC_LSR-dw_YmwoYjgjuQ&s' },
        { name: 'Gemini', field: 'Chatbot', description: 'AI model for chat-based responses.', imageUrl: 'https://logowik.com/content/uploads/images/google-ai-gemini91216.logowik.com.webp' },
        { name: 'Claude AI', field: 'ChatBot', description: 'Large language model for generating text-based responses.', imageUrl: 'https://claude.ai/images/claude_ogimage.png' },
        { name: 'Mistral AI', field: 'ChatBot', description: 'LLM for generating and understanding Chat based response.', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5ktTNoHsJxnmPcqv-XHGcnR4Leuab4mAelQ&s' },
      ],
    },
    {
      category: 'Image Creation',
      apps: [
        { name: 'DALL-E', field: 'Image Generation', description: 'An AI model for generating images from text descriptions.', imageUrl: 'https://www.casosexitosos.com/wp-content/uploads/2023/06/logo_DALL-E-1024x626.png' },
        { name: 'MidJourney', field: 'Image Generation', description: 'Generates images from natural language descriptions and texts.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Midjourney_Emblem.svg' },
        { name: 'Stable Diffusion', field: 'Image Generation', description: 'Generative AI model that produces unique photorealistic images from text and image prompts.', imageUrl: 'https://striking-kindness-e0d93214bb.media.strapiapp.com/Stable_Diffusion_logo_2b68efd6c7.png' },
        { name: 'Leonardo AI', field: 'Image Generation', description: 'Leonardo AI is a feature-packed generative AI tool for creating AI art.', imageUrl: 'https://www.drupal.org/files/project-images/image_6.jpg' },
      ],
    },
  ];

  // Get the list of categories
  const categories = ['All', ...aiApps.map(category => category.category)];

  // Filter apps based on the selected category
  const filteredApps = selectedCategory === 'All'
    ? aiApps.flatMap(category => category.apps).filter((value, index, self) => 
        index === self.findIndex((t) => (
          t.name === value.name
        ))
      )
    : aiApps.find(category => category.category === selectedCategory)?.apps || [];

  return (
    <>
      <Navbar />
      <div className="bg-slate-100 ">
        <div className="container mx-auto p-4 bg-slate-100">
          <h1 className="text-4xl font-bold text-center mb-4">AI Tools</h1>
          <p className="text-center text-lg mb-8">
            Discover the latest AI tools across various Fields.From image
            creation to coding,explore how AI is transforming the world.
          </p>
          <div className="text-center mb-8">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="p-2 border border-gray-300 rounded"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {filteredApps.map((app) => (
              <div
                key={app.name}
                className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={app.imageUrl}
                  alt={`${app.name} image`}
                  className="w-20 h-20 object-cover mb-4 mx-auto rounded-md"
                />
                <h3 className="text-xl font-semibold text-gray-700">
                  {app.name}
                </h3>
                <p className="text-gray-600 mb-2">{app.field}</p>
                <p className="text-gray-500 text-sm">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center p-10">
          <button className="bg-green-500 text-white rounded-md px-6 py-3 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300 ease-in-out">
            <a href="/" className="text-white font-semibold">
            Return Home
            </a>
          </button>
        </div>
      </div>
    </>
  );
};

export default AIApps;
