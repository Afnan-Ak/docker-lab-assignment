from flask import Flask
import redis
import os

app = Flask(__name__)
redis_host = os.environ.get('REDIS_HOST', 'redis')
r = redis.Redis(host=redis_host, port=6379, db=0)

@app.route('/')
def index():
    count = r.incr('counter')
    return f"Counter: {count}"
