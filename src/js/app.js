/**
 * @file Main application logic for Vignette
 * @author Expert Full-Stack Developer
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import { Noxen } from './components/Noxen';

/**
 * Main Vignette application component
 * @returns {JSX.Element} Vignette app
 */
const VignetteApp = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [brandColors, setBrandColors] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);

  useEffect(() => {
    // Fetch brand colors and templates from API
    const fetchBrandData = async () => {
      try {
        const colorsResponse = await axios.get('/api/brand-colors');
        setBrandColors(colorsResponse.data);

        const templatesResponse = await axios.get('/api/templates');
        setTemplates(templatesResponse.data);
      } catch (error) {
        console.error('Error fetching brand data:', error);
      }
    };

    fetchBrandData();
  }, []);

  const onSubmit = async (data) => {
    try {
      const requestData = {
        ...data,
        templateId: selectedTemplate.id,
        brandColors: brandColors,
      };

      const response = await axios.post('/api/generate-image', requestData);
      setGeneratedImage(response.data.imageUrl);
    } catch (error) {
      console.error('Error generating image:', error);
    }
  };

  return (
    <div className="bg-noxen-beige min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-noxen-brown text-4xl font-bold mb-8">Vignette</h1>

      {!generatedImage ? (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
          <div className="mb-4">
            <label htmlFor="text" className="block text-noxen-brown font-bold mb-2">
              Text
            </label>
            <input
              type="text"
              id="text"
              {...register('text', { required: true })}
              className={`border-2 border-noxen-brown rounded-lg py-2 px-4 w-full ${
                errors.text ? 'border-red-500' : ''
              }`}
            />
            {errors.text && <p className="text-red-500 mt-2">Text is required.</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="template" className="block text-noxen-brown font-bold mb-2">
              Template
            </label>
            <select
              id="template"
              {...register('template', { required: true })}
              className={`border-2 border-noxen-brown rounded-lg py-2 px-4 w-full ${
                errors.template ? 'border-red-500' : ''
              }`}
              onChange={(e) => setSelectedTemplate(templates.find((t) => t.id === e.target.value))}
            >
              <option value="">Select a template</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
            {errors.template && <p className="text-red-500 mt-2">Template is required.</p>}
          </div>

          <button
            type="submit"
            className="bg-noxen-brown text-noxen-beige font-bold py-2 px-4 rounded-lg hover:bg-noxen-brown-dark transition-colors duration-300"
          >
            Generate Image
          </button>
        </form>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
          <img src={generatedImage} alt="Generated" className="w-full" />
          <button
            onClick={() => setGeneratedImage(null)}
            className="bg-noxen-brown text-noxen-beige font-bold py-2 px-4 rounded-lg hover:bg-noxen-brown-dark transition-colors duration-300 mt-4"
          >
            Generate Another
          </button>
        </div>
      )}
    </div>
  );
};

export default VignetteApp;