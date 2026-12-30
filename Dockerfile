# Use Python slim image as base
FROM python:3.11-slim

# Install Node.js 20
RUN apt-get update && apt-get install -y curl \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy project files
COPY ml-model/ ./ml-model/
COPY backend/ ./backend/

# Install Python ML dependencies and train model if .pkl files aren't present
RUN pip install --no-cache-dir -r ml-model/requirements.txt \
    && python ml-model/train.py

# Install Node.js backend dependencies
WORKDIR /app/backend
RUN npm install --omit=dev

# Render injects PORT automatically
ENV PORT=5000
ENV PYTHON_PATH=python3
EXPOSE 5000

CMD ["npm", "start"]