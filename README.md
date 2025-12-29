# 🔐 Auth System - JWT Authentication with Docker & Kubernetes

A production-ready, scalable authentication system implementing JWT access and refresh token architecture with secure token rotation. Built with modern technologies and containerized for seamless deployment.

## ✨ Key Features

- 🎫 **JWT Authentication**: Dual-token system (access + refresh) with automatic rotation
- 🔄 **Session Management**: Multi-device tracking and selective logout capabilities  
- 🐳 **Docker Ready**: Complete containerization with docker-compose for dev and production
- ☸️ **Kubernetes Native**: Production-grade K8s manifests with health checks and auto-scaling
- 🗄️ **MongoDB Integration**: Secure database with replica set support and initialization scripts
- 🛡️ **Security First**: Rate limiting, bcrypt hashing, CORS, helmet, and input validation
- 📊 **Database UI**: Mongo Express for easy database management and monitoring
- 🚀 **CI/CD Ready**: Automated deployment pipelines and health monitoring

## 🛠️ Tech Stack

**Backend**: Node.js, Express, Mongoose  
**Database**: MongoDB with replica set support  
**Authentication**: JWT (jsonwebtoken), bcrypt  
**Container**: Docker, Docker Compose  
**Orchestration**: Kubernetes  
**Tools**: Mongo Express, PM2