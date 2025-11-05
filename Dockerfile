# 1. Start with an official Python base image
# Using 'slim' keeps the image size smaller
FROM python:3.11-slim

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy the requirements file first to leverage Docker cache
COPY requirements.txt .

# 4. Install the Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of your application code into the container
COPY . .

# 6. Expose the port that the app runs on
EXPOSE 5000

# 7. Define the command to run your application
# We use 'debug=True' in app.py for the reloader,
# so Flask's built-in server is fine for development.
CMD ["python", "app.py"]