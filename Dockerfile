# Use a Node.js base image for the build stage
FROM node:14-alpine AS build

# Set the working directory
WORKDIR /app

# Copy the package.json and package-lock.json files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the source code
COPY . .

# Build the React app
RUN npm run build

# Use a lightweight Node.js base image for the production stage
FROM node:14-alpine

# Set the working directory
WORKDIR /app

# Copy the built React app from the build stage
COPY --from=build /app/build ./build

# Install production dependencies
RUN npm install --only=production

# Expose the port the app will run on
EXPOSE 3000

# Set the environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Start the app
CMD ["npm", "start"]