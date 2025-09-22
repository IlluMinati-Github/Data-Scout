# /backend/Dockerfile

# Use a lightweight official Python image as the base.
FROM python:3.11-slim

# Set the working directory inside the container.
WORKDIR /app

# Copy the requirements file into the container first.
# This allows Docker to cache the layer, so dependencies aren't re-installed
# if only the application code changes.
COPY ./requirements.txt /app/requirements.txt

# Install the dependencies. The --no-cache-dir flag is for efficiency.
RUN pip install --no-cache-dir --upgrade -r /app/requirements.txt

# Copy the entire backend application code into the container.
COPY ./app /app/app

# Expose the port that the application will run on.
EXPOSE 8000

# Command to run the application using Uvicorn.
# We use the exec form to ensure proper signal handling.
# The --host 0.0.0.0 makes the app accessible from outside the container.
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]