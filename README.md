\# Atelier 7 - Logs and Monitoring



\## 1. Project Overview



This project implements a monitoring and logging environment for a Node.js API using Docker Compose.



The objective is to collect application logs, expose application metrics, visualize performance indicators, and detect service failures.



\## 2. Architecture



The environment contains:



\- Node.js: REST API

\- MongoDB: Database

\- Winston: Application logging

\- Morgan: HTTP request logging

\- Prometheus: Metrics collection

\- Grafana: Metrics visualization

\- Docker Compose: Container orchestration

\- GitHub Actions: Continuous Integration (CI)



\## 3. Project Structure



```text

Atelier\_7\_Analyse\_Amelioration/

├── .github/

│   └── workflows/

│       └── ci.yml

├── monitoring/

│   └── prometheus.yml

├── logs/

├── src/

│   ├── app.js

│   ├── logger.js

│   └── metrics.js

├── test/

│   └── metrics.test.js

├── Dockerfile

├── docker-compose.yml

├── package.json

├── package-lock.json

└── .gitignore

```



\## 4. Technologies



| Technology | Purpose |

|---|---|

| Node.js | Backend API |

| MongoDB | Database |

| Winston | Application logs |

| Morgan | HTTP logs |

| Prometheus | Metrics collection |

| Grafana | Monitoring dashboard |

| Docker | Containerization |

| GitHub Actions | CI automation |



\## 5. Installation and Execution



Install dependencies:



```bash

npm ci

```



Run the application locally:



```bash

npm start

```



Start the complete Docker environment:



```bash

docker compose up -d --build

```



Check containers:



```bash

docker compose ps

```



Stop services:



```bash

docker compose down

```



\## 6. Application Endpoints



| Endpoint | Description |

|---|---|

| / | API welcome endpoint |

| /health | Application and database health |

| /error | Simulates an HTTP 500 error |

| /metrics | Exposes Prometheus metrics |



\## 7. Monitoring Access



| Service | URL |

|---|---|

| API | http://localhost:3002 |

| Grafana | http://localhost:3001 |

| Prometheus | http://localhost:9090 |

| Prometheus Targets | http://localhost:9090/targets |



Grafana default credentials:



\- Username: admin

\- Password: admin



Prometheus datasource URL inside Docker:



http://prometheus:9090



\## 8. Metrics



The application exposes:



\- HTTP request counter

\- HTTP error counter

\- HTTP request duration histogram

\- Node.js default process metrics



The Grafana dashboard includes:



\- HTTP Requests per Minute

\- HTTP Error Rate (%)

\- RAM Usage (MB)



\## 9. Logging



Winston records structured JSON logs to the console and `logs/app.log`.



Morgan records incoming HTTP requests and their responses.



The `/error` endpoint generates a simulated error with HTTP status 500.



\## 10. Testing



Check JavaScript syntax:



```bash

npm run check

```



Run automated tests:



```bash

npm test

```



The project includes two automated tests for HTTP request and error counters.



\## 11. Continuous Integration



GitHub Actions automatically executes the following steps on push and pull requests targeting `main`:



1\. Checkout repository

2\. Setup Node.js 22

3\. Install dependencies

4\. Check JavaScript syntax

5\. Run automated tests

6\. Build Docker image



\## 12. GitHub Repository



https://github.com/ynssmq/atelier7-devops-test



\## 13. Conclusion



This project demonstrates application logging, custom metrics collection, monitoring dashboards, Docker-based services, and automated CI validation.

