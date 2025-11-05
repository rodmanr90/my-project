from flask import Flask

# Create the application instance
app = Flask(__name__)

@app.route('/')
def hello():
    """Returns a simple greeting."""
    return "Hello, World! This is my Flask app running in Docker!"

if __name__ == '__main__':
    # The 'host' argument is crucial for Docker
    # '0.0.0.0' means "listen on all available network interfaces"
    # This makes the app accessible from outside the container.
    app.run(host='0.0.0.0', port=5000, debug=True)