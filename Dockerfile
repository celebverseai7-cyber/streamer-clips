FROM node:18-alpine

WORKDIR /app

# Install system dependencies
RUN apk add --no-cache \
    ffmpeg \
    python3 \
    py3-pip \
    build-base \
    python3-dev

# Install Python dependencies
RUN pip install --no-cache-dir \
    opencv-python \
    numpy

# Copy backend
COPY backend ./backend
COPY frontend ./frontend

# Install backend dependencies
WORKDIR /app/backend
RUN npm install --production

# Install frontend dependencies and build
WORKDIR /app/frontend
RUN npm install
RUN npm run build

# Set backend as working directory
WORKDIR /app/backend

# Expose ports
EXPOSE 5000 3000

# Start backend
CMD ["npm", "start"]
