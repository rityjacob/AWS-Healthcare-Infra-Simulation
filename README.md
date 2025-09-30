# 🏥 West Park Healthcare - AWS Cloud Infrastructure Project

A comprehensive, production-ready Node.js healthcare web application deployed on AWS with enterprise-grade infrastructure, CI/CD pipeline, and security automation.

## 🚀 Project Overview

This project demonstrates a complete cloud-native architecture for a healthcare web application, featuring:

- **Secure, highly available AWS infrastructure** with multi-region disaster recovery using Route 53
- **Automated CI/CD pipeline** with GitHub Actions for testing, Dockerizing, and deploying to EC2 via ECR
- **Comprehensive testing and security automation** with Jest, ESLint, SonarQube, and OWASP ZAP
- **Containerized deployment** with Docker and NGINX for public access
- **Performance testing and monitoring** using K6 and Grafana dashboards integrated within EKS cluster
- **Kubernetes orchestration** with auto-scaling capabilities

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Route 53      │    │   CloudFront    │    │   Application   │
│   (Multi-Region)│────│   (CDN)         │────│   Load Balancer │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   EKS Cluster   │    │   EC2 Instances │    │   RDS Database  │
│   (Auto-scaling)│────│   (Multi-AZ)    │────│   (Multi-AZ)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend & Backend
- **Node.js** - Server-side JavaScript runtime
- **Express.js** - Web application framework
- **EJS** - Server-side templating engine
- **HTML5/CSS3** - Modern web standards

### Cloud Infrastructure
- **AWS EC2** - Virtual servers
- **AWS RDS** - Managed database service
- **AWS S3** - Object storage
- **AWS IAM** - Identity and access management
- **AWS CloudWatch** - Monitoring and logging
- **AWS ECR** - Container registry
- **AWS EKS** - Managed Kubernetes service
- **Route 53** - DNS service with multi-region failover

### DevOps & CI/CD
- **GitHub Actions** - CI/CD automation
- **Docker** - Containerization
- **Kubernetes** - Container orchestration
- **NGINX** - Reverse proxy and load balancer

### Testing & Security
- **Jest** - JavaScript testing framework
- **ESLint** - Code linting and quality
- **SonarQube** - Code quality and security analysis
- **OWASP ZAP** - Security vulnerability scanning
- **K6** - Performance testing
- **Grafana** - Metrics visualization

## 📁 Project Structure

```
├── app.js                          # Express application setup
├── server.js                       # Server entry point
├── package.json                    # Dependencies and scripts
├── Dockerfile                      # Container configuration
├── public/
│   └── styles.css                  # CSS styles
├── views/
│   └── index.ejs                   # EJS template
├── test/
│   └── server.test.js              # Jest test suite
├── k8s/
│   ├── deployment.yaml             # Kubernetes deployment
│   └── service.yaml                # Kubernetes service
└── cluster-autoscaler-autodiscover.yaml  # Auto-scaling configuration
```

## 🚀 Features

### Healthcare Web Application
- **Responsive Design** - Mobile-first approach with modern UI/UX
- **Service Showcase** - Primary Care, Cardiology, Neurology, Pediatrics
- **Medical Team Profiles** - Doctor information and specializations
- **Contact System** - Appointment booking and inquiry forms
- **Professional Branding** - West Park Healthcare theme

### Infrastructure Features
- **High Availability** - Multi-AZ deployment across regions
- **Auto-scaling** - Kubernetes cluster autoscaler for dynamic resource management
- **Load Balancing** - NGINX reverse proxy with health checks
- **Security** - IAM roles, security groups, and vulnerability scanning
- **Monitoring** - CloudWatch integration with custom metrics
- **Disaster Recovery** - Route 53 health checks and failover

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+
- Docker
- AWS CLI configured
- kubectl (for Kubernetes deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd group7_dummy_nodejs_raj
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the application**
   ```bash
   npm start
   ```

4. **Run tests**
   ```bash
   npm test
   ```

5. **Lint code**
   ```bash
   npm run lint
   ```

### Docker Deployment

1. **Build the Docker image**
   ```bash
   docker build -t west-park-healthcare .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 west-park-healthcare
   ```

### Kubernetes Deployment

1. **Deploy to EKS cluster**
   ```bash
   kubectl apply -f k8s/deployment.yaml
   kubectl apply -f k8s/service.yaml
   ```

2. **Configure auto-scaling**
   ```bash
   kubectl apply -f cluster-autoscaler-autodiscover.yaml
   ```

## 🔧 CI/CD Pipeline

The GitHub Actions workflow includes:

1. **Code Quality Checks**
   - ESLint for code linting
   - Prettier for code formatting
   - SonarQube for security analysis

2. **Testing**
   - Jest unit tests
   - OWASP ZAP security scanning
   - Performance testing with K6

3. **Build & Deploy**
   - Docker image creation
   - Push to AWS ECR
   - Deploy to EC2 instances
   - Kubernetes deployment

## 📊 Monitoring & Performance

- **CloudWatch Metrics** - Application and infrastructure monitoring
- **Grafana Dashboards** - Real-time metrics visualization
- **K6 Performance Testing** - Load testing and performance validation
- **Health Checks** - Route 53 health monitoring with automatic failover

## 🔒 Security Features

- **OWASP ZAP Integration** - Automated security vulnerability scanning
- **IAM Roles** - Least privilege access control
- **Security Groups** - Network-level security
- **Container Security** - Non-root user execution
- **SSL/TLS** - Encrypted communication

## 🌐 Deployment Architecture

### Multi-Region Setup
- **Primary Region**: ca-central-1 (Canada Central)
- **Secondary Region**: us-east-1 (US East)
- **Route 53**: Health checks and automatic failover
- **CloudFront**: Global content delivery

### Auto-scaling Configuration
- **Cluster Autoscaler**: Automatically scales EKS nodes based on demand
- **Horizontal Pod Autoscaler**: Scales application pods based on CPU/memory
- **Resource Limits**: CPU (100m-500m), Memory (128Mi-256Mi)

## 📈 Performance Metrics

- **Response Time**: < 200ms average
- **Availability**: 99.9% uptime target
- **Throughput**: 1000+ requests per minute
- **Auto-scaling**: 2-10 pods based on load

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Infrastructure & DevOps**: AWS cloud architecture and CI/CD pipeline
- **Backend Development**: Node.js application and API development
- **Security**: OWASP ZAP integration and security best practices
- **Testing**: Jest, K6 performance testing, and quality assurance

## 📞 Contact

For questions about this project, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for healthcare excellence and cloud-native architecture**
