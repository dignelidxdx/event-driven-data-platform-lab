# AWS Architecture: Learn and Evaluate

AWS services are building blocks with different responsibility boundaries, delivery guarantees, failure modes, and billing dimensions. Selecting a service is an architecture decision tied to a requirement, not a checklist. This guide is an orientation; verify behavior, limits, regional availability, and current pricing in AWS documentation before production decisions.

## Start from the application

Before naming services, describe the system using the [System Design Process](../framework/system-design-process/README.md): users, outcomes, owned data, workload, and quality goals. For an existing app, map its runtime, routes, state, integrations, background tasks, packaging, and deployment constraints. Separate observations, assumptions, and unknowns.

Ask questions only when answers could change the design:

- Is work interactive, scheduled, event-triggered, or mixed? What are normal/peak requests, payload sizes, and background durations?
- Which responses must be synchronous? Can work be delayed, retried, or completed asynchronously?
- What data is authoritative, how is it queried and updated, and what consistency or transaction boundaries are required?
- What sensitivity, retention, residency, backup, recovery, and deletion needs apply?
- What availability and recovery outcomes matter, and which targets remain unknown?
- Who deploys, observes, secures, and troubleshoots the system? What platform skills do they have?
- What cost ceiling or predictability matters? What region and usage assumptions are needed for an estimate?

Compare options in [Options and Trade-offs](../framework/system-design-process/05-options-and-trade-offs.md), then communicate boundaries and flows in [High-Level Architecture](../framework/system-design-process/06-high-level-architecture.md). Record consequential choices in an ADR.

## A service is a responsibility, not a diagram icon

For each component, state its job, requirement, data ownership, callers, failure behavior, and operating/cost consequences. If no requirement justifies it, leave it out. A small app may need only an application runtime, database, object storage, and basic identity/secrets/monitoring. User count alone cannot determine workload, cost, or architecture.

### HTTP entry and compute

| Option | Responsibility and decision questions | Trade-offs |
|---|---|---|
| API Gateway | Managed API front door. Are routing, authorization integration, throttling, API lifecycle, or request features needed? | Pricing, supported protocols/features, latency, limits, integration. Compare with an Application Load Balancer or direct ingress. |
| AWS Lambda | Runs functions in response to events or requests without managing a server fleet. Is work bounded and compatible with its runtime, duration, and concurrency model? | Invocation/duration costs, startup behavior, execution limits, state externalization, retries, debugging. |
| ECS with Fargate | Runs containerized tasks/services without managing EC2 hosts. Is a persistent API or worker best operated as a container? | CPU/memory time, task scaling, networking, deployment operations, minimum running capacity. |
| EKS | Managed Kubernetes control plane. Is Kubernetes compatibility or an established platform capability a concrete requirement? | Cluster/workload operations, upgrades, networking, security, telemetry, costs. It is not the default for every container. |

### Messaging and event routing

| Service | Mental model | Selection questions |
|---|---|---|
| SQS | Work queue; consumers compete to process messages. | Is producer/worker decoupling needed? What visibility timeout, retry, ordering, duplicate, and dead-letter behavior is required? Standard and FIFO differ; verify current details. |
| SNS | Pub/sub topic that fans notifications out to subscribers. | Should one notification reach several subscribers? Does each need independent retry/backlog, perhaps through its own queue? |
| EventBridge | Event bus routes events to targets using rules and filters. | Do producers publish events for independently selected targets? Who owns schema evolution, permissions, retries, and failed-delivery recovery? |

These services do not make application side effects exactly-once by themselves. Design for duplicates where they can occur; define retries, poison-message handling, idempotency, ordering, and replay/recovery. Use synchronous HTTP when a caller needs an immediate result; asynchronous messaging changes response semantics and operations.

### Data and object storage

Choose storage from access patterns, invariants, lifecycle, and recovery. RDS/Aurora provide managed relational options; DynamoDB is a managed key-value/document database; S3 is object storage. They are not interchangeable. Specify queries, transaction boundaries, consistency, indexes, schema evolution, backup/restore, retention, and deletion first. See [Data and Storage](data-and-storage.md).

### AI with Bedrock

First ask what user outcome is needed and whether deterministic software, retrieval/search, or an existing provider can meet it. If AI is justified, define permitted data, evidence/grounding, evaluation, output controls, latency and variable-cost tolerance, and whether the model advises or takes bounded/automated action. Require deterministic validation for consequential operations and define stop, refusal, and human escalation. Verify current model, region, feature, and data-handling details in AWS documentation.

### Cross-cutting capabilities

- **IAM:** Define identities and least-privilege permissions between users, workloads, and services. Avoid shared long-lived credentials where workload identity is available.
- **Secrets Manager / Systems Manager Parameter Store:** Evaluate secret lifecycle, rotation, access, and retrieval; do not put secrets in source, images, or plain-text deployment files.
- **CloudWatch:** Choose logs, metrics, traces, dashboards, alarms, and retention that help operators resolve user-impacting failures. Avoid sensitive payloads in logs by default.
- **Networking and edge:** Make public/private boundaries, ingress, egress, DNS, TLS, and content delivery explicit. Add network components only for security, connectivity, or performance requirements.
- **Infrastructure as code:** Select repeatable, reviewable provisioning appropriate to team skills. Terraform or CloudFormation/CDK are tools, not architecture; do not add them before a repeatability or governance need exists.

## Architecture evaluation output

An application evaluation should show:

1. Current system boundary and observed components/flows.
2. Unknown requirements and explicitly labeled assumptions.
3. A simple viable baseline and justified alternatives.
4. Proposed component responsibilities and request/event/data flow.
5. Why each service fits, what it replaces, and what work or failure modes it adds.
6. Security, reliability/recovery, observability, operating ownership, and cost drivers.
7. Questions or a focused validation experiment that could change the recommendation.

Do not equate a proposal with a deployed architecture. Review does not authorize resource, secret, account, IAM, or deployment changes.

## Authoritative AWS references

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [AWS service documentation](https://docs.aws.amazon.com/)
- [AWS Pricing](https://aws.amazon.com/pricing/)
- [AWS Pricing Calculator](https://calculator.aws/)

## Practice prompts

- A REST API has bursty traffic and performs a short independent image transformation. What facts decide between Lambda and a container worker? What response behavior does the user need?
- An order commit must be fast, while email and analytics may happen later. Which work stays synchronous, and what delivery/recovery guarantees do asynchronous paths need?
- An app runs as one container with a relational database. What evidence would justify adding API Gateway, a queue, multiple services, or Kubernetes?
- A support assistant is proposed using Bedrock. What evidence/data are authorized, what can the model decide, and how are unsupported or harmful actions contained?
## AWS architecture educator (skill draft)

The matching reference guide is [AWS architecture: learn and evaluate](../../../docs/system-design/concepts/aws-architecture.md). Use this behavior when teaching service concepts or assessing an application:

- Teach in the user's language. Explain service purpose, request/data flow, guarantees and limits, operational responsibilities, alternatives, cost drivers, and decision questions.
- For app reviews, inspect available code and distinguish observations, assumptions, estimates, and unknowns. Ask only missing facts that could change the design. Offer a simple viable baseline and compare justified alternatives.
- Explain API Gateway versus load balancer/ingress, Lambda versus ECS/Fargate, SQS versus SNS versus EventBridge, and relational versus key-value/document/object storage based on workload and guarantees. Do not use a service checklist.
- Treat EKS/Kubernetes as requiring a concrete need. Bedrock requires an evidenced AI outcome, authorized data, defined AI authority, validation, and human escalation.
- Do not infer load/cost from user count. Verify current AWS service details, regional availability, and pricing with authoritative sources. Never create AWS resources, secrets, or deployments without authorization.
- Clearly mark recommendations as proposals and explain flow, risks, validation, security, operations, recovery, and cost drivers.
`[AWS services learning catalog](aws-services-catalog.md)` covers the service landscape, AWS MCP versus AWS Emulator, and command-line paths for ECR, EKS, and AMIs.
