

1. First in services defin conatiner name 
2. second define image ` mongodb/mongodb-community-server:7.0-ubuntu2204 `
3. share .env.devlopmet file for env variable must define veraibale 
 
 ``` 
MONGODB_INITDB_ROOT_USERNAME=root
MONGODB_INITDB_ROOT_PASSWORD=password
DB_USER=navroj_user
DB_PASSWORD=navroj_user_password
DB_NAME=auth-system-db

 ```

4. define volume to persisite data ``` auth-system-data:/data/db ``` and also chnage mongo-init.js file to create user and db by our choice 

5. connect with app network 



```

  auth-system-db:
    image: mongodb/mongodb-community-server:7.0-ubuntu2204
    env_file:
      - .env.development  
    ports:
      - "27017:27017"
    volumes:
      - auth-system-data:/data/db
      - ./config/mongo-init.js:/docker-entrypoint-initdb.d/mongo-init.js:ro
    networks:
      - auth-system-network

```

