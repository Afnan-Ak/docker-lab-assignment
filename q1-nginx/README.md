# Q1 - Run Nginx Web Server

Commands:

```bash
# pull image
docker pull nginx

# run nginx mapping host 8080 -> container 80
docker run -d -p 8080:80 --name mynginx nginx

# check running
docker ps

# open in browser: http://localhost:8080
```
