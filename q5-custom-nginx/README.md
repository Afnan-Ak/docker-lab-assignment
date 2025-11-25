# Q5 - Custom Nginx Image

Build and run:
```bash
cd q5-custom-nginx
docker build -t mynginx-custom .
docker run -d -p 8081:80 --name mynginx-custom mynginx-custom
# open http://localhost:8081
```
