# Q11 - Node.js + MongoDB

Run MongoDB and Node app (example):
```bash
# run mongo
docker run -d --name mongo -p 27017:27017 mongo

# build node image
cd q11-node-mongo
docker build -t node-app .

# run node and link to mongo (or use network)
docker run -d --name node-app -p 3000:3000 --link mongo:mongo node-app

# POST data
curl -X POST http://localhost:3000/save -H "Content-Type: application/json" -d '{"name":"Afnan"}'

# GET data
curl http://localhost:3000/list
```
