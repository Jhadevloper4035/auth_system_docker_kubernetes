


 # how to Write docker compose file for app , mongodb server 

 eg app ............

 ```

 name: auth-system-dev

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    env_file:
      - .env.development
    ports:
      - "5000:5000"
    volumes:
      - ./src:/app/src:cached
    networks:
      - auth-network


networks:
  auth-network:
    driver: bridge
    

 ```


1. first define name fot the container/app 
2. create app and in app give two main context : . , dockerfile : Dockerfile 
3. then give .env.devlopment file 
4. then expose port or link port 
5. then share nwtwork , volumenes and depend on 
