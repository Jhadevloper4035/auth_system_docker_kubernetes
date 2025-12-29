

```

  auth-system-db-client:
    image: mongo-express:1.0.2
    restart: unless-stopped
    env_file:
      - .env.development  
    environment:
      - ME_CONFIG_MONGODB_ADMINUSERNAME=root
      - ME_CONFIG_MONGODB_ADMINPASSWORD=rootuser1234
      - ME_CONFIG_MONGODB_URL=mongodb://root:rootuser1234@auth-system-db:27017/
      - ME_CONFIG_BASICAUTH_USERNAME=navroj_user
      - ME_CONFIG_BASICAUTH_PASSWORD=navroj_user_password
    ports:
      - "8081:8081"
    networks:
      - auth-system-network
    depends_on:
      - auth-system-db

```


