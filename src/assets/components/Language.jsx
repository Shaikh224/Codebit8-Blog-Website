// src/pages/LanguagePage.js
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="container mx-auto text-center">
      <p className="text-sm">© 2024 CODEBIT8. All rights reserved.</p>
      <p className="text-sm">Email: Codebit82024@gmail.com</p>
      <div className="mt-4">
        
        <a href="https://www.instagram.com/codebit8?igsh=bjE0eGh5NTRpcmho" className="text-gray-400 hover:text-white mx-2">Instagram</a>
        <a href="https://www.facebook.com" className="text-gray-400 hover:text-white mx-2">Facebook</a>
        <a href="https://www.linkedin.com" className="text-gray-400 hover:text-white mx-2">LinkedIn</a>
      </div>
    </div>
  </footer>
);

const LanguagePage = () => {
  const categories = [
    {
      category: 'Web Development',
      languages: [
        {
          title: 'JavaScript',
          description: `Versatile scripting language for client-side web development.
          Creating interactive web pages, handling browser events, AJAX requests, frontend frameworks like React, Vue, Angular.`,
          link: 'https://www.javascript.com/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
          difficulty: 'Intermediate'
        },
        {
          title: 'HTML',
          description: `Standard markup language for structuring web content.
          Defining the structure and content of web pages, works in conjunction with CSS and JavaScript`,
          link: 'https://www.w3schools.com/html/default.asp',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
          difficulty: 'Beginner'
        },
        {
          title: 'CSS',
          description: `Stylesheet language for describing the presentation of HTML elements.
          Controlling layout, colors, fonts, and appearance of web pages, ensuring responsive design.`,
          link: 'https://www.w3schools.com/css/default.asp',
          imageUrl:"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
          difficulty: 'Beginner'
        },
        {
          title: 'TypeScript',
          description: `Superset of JavaScript adding static typing and other features.
          Enhancing JavaScript code quality, large-scale frontend applications, Angular framework development.`,
          link: 'https://www.typescriptlang.org/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
          difficulty: 'Intermediate'
        },
        {
          title: 'React',
          description: `JavaScript library for building user interfaces, particularly for single-page applications (SPAs).
          Provides a component-based architecture for creating reusable UI components.`,
          link: 'https://react.dev/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg",
          difficulty: 'Intermediate'
        },
        {
          title: 'Angular',
          description: `TypeScript-based open-source framework for building web applications.
          Comprehensive framework with built-in tools and features for development.`,
          link: 'https://angular.dev/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg",
          difficulty: 'Intermediate'
        },
      ]
    },
    {
      category: 'Programming Language',
      languages: [
        {
          title: 'Python',
          description: `General-purpose, versatile language used extensively in web development, scientific computing, data analysis, artificial intelligence (AI), and machine learning (ML). Easy to learn and read, with a large standard library and third-party packages.`,
          link: 'https://www.python.org/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg",
          difficulty: 'Easy'
        },
        {
          title: 'Java',
          description: `Object-oriented language used for building scalable enterprise applications, Android apps, and large-scale systems.Platform independence (write once, run anywhere), strong community support, extensive libraries (Java SE, Java EE).`,
          link: 'https://www.java.com/en/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original-wordmark.svg",
          difficulty: 'Moderate'
        },
        {
          title: 'C++',
          description: `General-purpose, high-performance language used in system/software development, game development, and applications requiring efficiency.
          Fast execution speed, control over hardware, memory management, and extensive libraries (STL, Boost).`,
          link: 'https://www.w3schools.com/cpp/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
          difficulty: 'Moderate'
        },
        {
          title: 'C',
          description: `Low-level language used for system programming, embedded systems, and performance-critical applications.
          Direct memory access, efficient and lightweight execution, extensive use in operating systems and hardware drivers.`,
          link: 'https://www.w3schools.com/c/index.php',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
          difficulty: 'Difficult'
        },
        {
          title: 'Csharp',
          description: `Object-oriented language developed by Microsoft, used for building Windows applications, web applications (ASP.NET), and games (Unity).
          Similar syntax to Java, integrated development with .NET framework, robust type-safety and memory management.`,
          link: 'https://www.w3schools.com/cs/index.php',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
          difficulty: 'Difficult'
        },
        {
          title: 'Ruby',
          description: ` High-level language known for its simplicity and productivity, used in web development (Ruby on Rails framework), scripting, and prototyping.
          Elegant syntax, developer-friendly with Rails framework for rapid development, strong community support.`,
          link: 'https://www.ruby-lang.org/en/',
          imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ruby/ruby-original-wordmark.svg",
          difficulty: 'Moderate'
        },

      ]
    },
    // Add more categories and languages here...
  ];

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen flex flex-col justify-center items-center py-16">
        <div className="max-w-7xl w-full px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-8">Programming and Web Development Guide</h1>
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <h2 className="text-xl font-semibold text-white bg-green-500 inline-block rounded-full px-4 py-2 mb-4">{category.category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.languages.map((language, languageIndex) => (
                  <div key={languageIndex} className="max-w-sm rounded overflow-hidden shadow-lg bg-white h-full flex flex-col">
                    {language.imageUrl && (
                      <div className="flex justify-center items-center h-24">
                        <img className="h-16" src={language.imageUrl} alt={language.title} />
                      </div>
                    )}
                    <div className="px-6 py-4 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-bold text-xl">{language.title}</div>
                        <span className="bg-gray-200 text-white rounded-full px-2 py-1 text-sm font-semibold">{language.difficulty}</span>
                      </div>
                      <p className="text-gray-700 text-base">{language.description}</p>
                    </div>
                    <div className="px-6 pt-4 pb-2 mb-3">
                      <Link to={language.link} className="inline-block bg-green-500 text-white rounded-full px-3 py-1 text-sm font-semibold">
                        Discover More
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default LanguagePage;
