FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user
RUN useradd -m -u 1000 behimelo && chown -R behimelo:behimelo /app
USER behimelo

# Expose port (if needed for webhooks)
EXPOSE 8080

# Set environment variables
ENV TELEGRAM_BOT_TOKEN=7499539828:AAHECNzHd_XPHPXzjD2g24F6glL__gkLXWk
ENV RADIOJAVAN_ACCESS_KEY=720466:3bb9f3a71ee015a604dd23af3f92c426

# Run the bot
CMD ["python", "bot.py"]