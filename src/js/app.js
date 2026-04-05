/**
 * Vignette - Main Application Logic
 *
 * This module contains the core functionality of the Vignette application,
 * including vignette creation, image/video/document processing, and Noxen CSS integration.
 *
 * @module app
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useEnvironment } from './hooks/useEnvironment';
import { applyVignette } from './utils/vignette';
import { validateInput } from './utils/validation';
import { Navbar, VignetteEditor, ContentPreview } from './components';

/**
 * Main Vignette application component.
 *
 * @returns {JSX.Element} The Vignette application UI.
 */
const App = () => {
  const { apiUrl } = useEnvironment();
  const [vignettes, setVignettes] = useState([]);
  const [selectedVignette, setSelectedVignette] = useState(null);
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetches available vignettes from the API.
   */
  useEffect(() => {
    const fetchVignettes = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${apiUrl}/vignettes`);
        setVignettes(response.data);
      } catch (err) {
        setError('Failed to fetch vignettes. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchVignettes();
  }, [apiUrl]);

  /**
   * Handles the selection of a vignette.
   *
   * @param {object} vignette - The selected vignette.
   */
  const handleVignetteSelect = (vignette) => {
    setSelectedVignette(vignette);
  };

  /**
   * Handles the upload and processing of content (image, video, or document).
   *
   * @param {File} file - The uploaded content file.
   */
  const handleContentUpload = async (file) => {
    if (!validateInput(file)) {
      setError('Invalid file type. Please upload an image, video, or document.');
      return;
    }

    try {
      setIsLoading(true);
      const processedContent = await applyVignette(file, selectedVignette);
      setContent(processedContent);
    } catch (err) {
      setError('Failed to process the content. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-noxen-beige text-noxen-brown min-h-screen">
      <Navbar />
      <div className="container mx-auto py-8">
        <h1 className="text-4xl font-bold mb-8">Vignette</h1>
        {error && (
          <div className="bg-noxen-red text-white p-4 mb-8 rounded">
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <VignetteEditor
            vignettes={vignettes}
            selectedVignette={selectedVignette}
            onVignetteSelect={handleVignetteSelect}
            onContentUpload={handleContentUpload}
            isLoading={isLoading}
          />
          <ContentPreview content={content} />
        </div>
      </div>
    </div>
  );
};

export default App;