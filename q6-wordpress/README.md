# Q6 - WordPress with Persistent MySQL

Use docker-compose to run WordPress + MySQL with a named volume that persists database files.

```bash
cd q6-wordpress
docker compose up -d
# open http://localhost:8082
#
# To stop and remove:
docker compose down
# Start again (data is preserved):
docker compose up -d
```
