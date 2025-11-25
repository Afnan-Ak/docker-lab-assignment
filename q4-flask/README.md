# Q4 - Flask Application Image

Build and run:
```bash
cd q4-flask
docker build -t flask-app .
docker run -d -p 5000:5000 --name flask-app-instance flask-app
# open http://localhost:5000
```
