import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AIApps from './assets/components/Artificial';

// Dynamically import the components
const Home = lazy(() => import('./assets/components/Home'));
const BlogPage = lazy(() => import('./assets/components/BlogPage'));
const About = lazy(() => import('./assets/components/About'));
const EditorPage = lazy(() => import('./assets/components/EditorPage'));
const Language = lazy(() => import('./assets/components/Language'));

export default function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/editor" element={<EditorPage />} />
          <Route path="/lang" element={<Language />} />
          <Route path="/artificial" element={<AIApps/>} />
          

        </Routes>
      </Suspense>
    </Router>
  );
}
