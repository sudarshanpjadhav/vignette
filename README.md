# Vignette

Vignette is a minimalist design tool that empowers small businesses and creators to effortlessly apply custom visual 'vignettes' to their online content, ensuring a cohesive, premium brand experience.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)

## Features
- Drag-and-drop vignette creation with pre-built templates
- One-click application of vignettes to images, videos, and documents
- Noxen CSS integration for seamless website branding
- Collaboration and team management features

## Tech Stack
- **Frontend**: React
- **Backend**: Node.js
- **Database**: MongoDB
- **CSS Framework**: Noxen CSS

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (version 14 or higher)
- [MongoDB](https://www.mongodb.com/) (version 4.4 or higher)

### Steps
1. Clone the repository:
   ```
   git clone https://github.com/your-username/vignette.git
   ```
2. Navigate to the project directory:
   ```
   cd vignette
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Set up the environment variables:
   - Create a `.env` file in the root directory.
   - Add the necessary environment variables (see [Configuration](#configuration) section).
5. Start the development server:
   ```
   npm start
   ```
6. Open your web browser and visit `http://localhost:3000` to access the Vignette application.

## Usage

1. **Create a Vignette**: Use the drag-and-drop interface to create a custom vignette from pre-built templates or your own designs.
2. **Apply a Vignette**: Select an image, video, or document, and click the "Apply Vignette" button to instantly transform your content with the chosen vignette.
3. **Manage Branding**: Integrate the Noxen CSS design system to ensure a cohesive visual brand across your online presence.
4. **Collaborate with Team**: Invite team members, assign roles, and manage access to shared vignettes and projects.

## Configuration

The following environment variables are required for the Vignette application:

- `MONGODB_URI`: The connection string for your MongoDB database.
- `JWT_SECRET`: A secret key used for JSON Web Token (JWT) authentication.
- `NOXEN_API_KEY`: Your API key for the Noxen CSS design system.

Create a `.env` file in the root directory and add the necessary variables:

```
MONGODB_URI=mongodb://username:password@host:port/database
JWT_SECRET=your_secret_key
NOXEN_API_KEY=your_noxen_api_key
```

## Contributing

We welcome contributions from the community! If you'd like to contribute to the Vignette project, please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes and ensure that the code follows the project's coding standards.
4. Write tests for your changes.
5. Submit a pull request with a detailed description of your changes.

## License

This project is licensed under the [MIT License](LICENSE).