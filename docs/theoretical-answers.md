\# Atelier 7 - Theoretical Questions and Answers



\## 1. What is the difference between a log and a metric?



A log is a detailed record of an event that happened in an application. It usually contains a timestamp, a log level, and a message describing the event.



A metric is a numerical measurement collected over time, such as the number of HTTP requests, error rate, or memory usage.



\*\*Example:\*\*

\- Log: An error occurred while processing an HTTP request.

\- Metric: The application received 150 requests during one minute.



\## 2. Why are logs alone not sufficient?



Logs provide detailed information about individual events, but they are not sufficient to monitor the overall health and performance of an application.



Metrics make it easier to measure trends, calculate error rates, observe resource usage, and detect performance degradation.



Using both logs and metrics provides a more complete view of the application.



\## 3. What is observability?



Observability is the ability to understand the internal state of a system by analyzing the information it exposes.



It commonly relies on three main signals:

\- Logs: Detailed records of events.

\- Metrics: Numerical measurements over time.

\- Traces: Information about requests as they travel through different services.



In this project, logs and metrics are implemented using Winston, Morgan, and Prometheus.



\## 4. Why centralize logs?



Centralizing logs means collecting application logs from different services or containers in one location.



It provides several advantages:

\- Easier troubleshooting.

\- Faster error investigation.

\- Better visibility across services.

\- Easier searching and correlation of events.

\- Less need to inspect each container individually.



In this project, Winston writes logs to the console and to the `logs/app.log` file, which is shared through a Docker volume.



\## 5. What is the difference between monitoring and alerting?



\*\*Monitoring\*\* is the continuous observation of an application's availability, performance, and resource usage using metrics and dashboards.



\*\*Alerting\*\* is the process of notifying a person or team when a defined condition or threshold is reached.



\*\*Example:\*\*

\- Monitoring: Prometheus observes that the API target is DOWN.

\- Alerting: An alert notification is sent to the responsible team when the API becomes unavailable.



In this project, Prometheus monitoring was tested by stopping the API container and observing the target status change to DOWN, then restarting it and confirming that it returned to UP.



The project demonstrates service-state detection. A notification-based alerting system, such as Prometheus Alertmanager, is not configured.

