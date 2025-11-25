# Q9 - MySQL + WordPress (manual network)

Create a custom network and run MySQL + WordPress on it:

```bash
docker network create wp-net

docker run -d --name wp-mysql --network wp-net -e MYSQL_ROOT_PASSWORD=pass123 -e MYSQL_DATABASE=wordpress mysql:8

docker run -d --name wp --network wp-net -p 8084:80 -e WORDPRESS_DB_HOST=wp-mysql:3306 -e WORDPRESS_DB_USER=root -e WORDPRESS_DB_PASSWORD=pass123 -e WORDPRESS_DB_NAME=wordpress wordpress

# open http://localhost:8084 and complete setup
```
