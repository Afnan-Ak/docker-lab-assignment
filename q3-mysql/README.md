# Q3 - Run MySQL 8 container

```bash
docker run -d --name mymysql -e MYSQL_ROOT_PASSWORD=pass123 -e MYSQL_DATABASE=mydb mysql:8

# enter container shell
docker exec -it mymysql bash

# connect inside container
mysql -u root -p
# enter password: pass123

# show databases inside mysql client
show databases;
```
