# Q7 - Flask with Bind Mount

Run with a bind mount to map your host folder into the container so edits reflect immediately:

```bash
cd q7-flask-bind
# from the host folder (where app.py lives)
docker run -d -p 5001:5000 -v "$PWD":/app -w /app python:3.10-slim bash -c "pip install flask && python app.py"
# open http://localhost:5001
```
Edit app.py in VS Code and refresh the page to see changes.
