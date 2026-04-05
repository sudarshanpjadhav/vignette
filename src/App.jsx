import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '@noxen/ui';

/**
 * Main React component for the Vignette application.
 * Handles user interactions, API calls, and rendering the UI.
 */
const App = () => {
  const [brandGuidelines, setBrandGuidelines] = useState(null);
  const [template, setTemplate] = useState(null);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  /**
   * Fetches the user's brand guidelines from the API.
   */
  const fetchBrandGuidelines = async () => {
    try {
      const response = await axios.get('/api/brand-guidelines');
      setBrandGuidelines(response.data);
    } catch (error) {
      console.error('Error fetching brand guidelines:', error);
      toast.error('Failed to fetch brand guidelines. Please try again later.');
    }
  };

  /**
   * Generates a new visual template based on the user's brand guidelines and content.
   */
  const generateTemplate = async () => {
    if (!brandGuidelines || !content.trim()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post('/api/generate-template', {
        brandGuidelines,
        content,
      });
      setTemplate(response.data);
    } catch (error) {
      console.error('Error generating template:', error);
      toast.error('Failed to generate template. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Publishes the generated template to the user's social media platforms.
   */
  const publishTemplate = async () => {
    if (!template) {
      return;
    }

    setIsLoading(true);

    try {
      await axios.post('/api/publish-template', template);
      toast.success('Template published successfully!');
    } catch (error) {
      console.error('Error publishing template:', error);
      toast.error('Failed to publish template. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBrandGuidelines();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-noxen-beige">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-noxen-brown text-2xl font-bold mb-4">Vignette</h1>
        <textarea
          className="w-full border border-noxen-brown rounded-md p-2 mb-4"
          placeholder="Enter your content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          className="bg-noxen-brown text-white py-2 px-4 rounded-md hover:bg-noxen-brown-dark transition-colors duration-300"
          onClick={generateTemplate}
          disabled={isLoading}
        >
          {isLoading ? 'Generating...' : 'Generate Template'}
        </button>
        {template && (
          <div className="mt-4">
            <img src={template.imageUrl} alt="Generated Template" className="w-full rounded-md" />
            <button
              className="bg-noxen-brown text-white py-2 px-4 rounded-md hover:bg-noxen-brown-dark transition-colors duration-300 mt-4"
              onClick={publishTemplate}
              disabled={isLoading}
            >
              {isLoading ? 'Publishing...' : 'Publish to Social Media'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;