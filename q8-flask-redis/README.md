# Q8 - Flask + Redis Counter App

Commands:

```bash
# create network
docker network create flasknet

# run redis
docker run -d --name redis --network flasknet redis

# build flask image
cd q8-flask-redis
docker build -t flask-redis .

# run flask connected to same network
docker run -d -p 5003:5000 --network flasknet --name flask-redis-instance flask-redis

# visit http://localhost:5003 multiple times - counter should increment
```
