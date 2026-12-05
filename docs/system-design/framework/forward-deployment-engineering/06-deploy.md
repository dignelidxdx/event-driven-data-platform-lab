# 6. Deploy

## Purpose

Put the solution in an environment where intended users can actually use it.

## Initial activities

- Confirm the target environment and deployment prerequisites.
- Apply access controls and operational readiness appropriate to the context.
- Coordinate release timing, user access, and ownership with the customer.
- Prepare suitable rollback or recovery arrangements and communicate them.
- Confirm the path for support and issue reporting after release.

## Deployment decision guide

Choose the smallest operational model that meets the application's security, recovery, availability, data, and growth needs. Monthly active users alone do not determine capacity or whether a design is production-ready: request bursts, background jobs, data durability, response-time expectations, and the cost of downtime also matter.

### Required discovery before sizing or generating configuration

Do not choose CPU or memory requests/limits, replica counts, autoscaling thresholds, instance sizes, database capacity, Terraform resource sizes, or production Kubernetes/Docker YAML until the project has answered the relevant questions below. If an answer is unknown, ask the human to provide a measured value, an agreed target, or permission to use an explicitly labeled provisional assumption. Do not silently turn guesses into production settings. This gate applies when evaluating an existing application too: inspect its code and deployment files, then confirm missing workload and operational requirements with its owner.

Capture the answers in a short workload and deployment brief before drafting configuration:

| Area | Ask and record |
|---|---|
| Users and usage | Who will use the application (people, integrations, internal systems)? How many registered, monthly active, daily active, and concurrent users are expected, and over what period? What are the main user journeys and how often does each user perform them? Separate observations from forecasts. |
| Request traffic | Which API routes or operations receive traffic? What are average and peak requests per second/minute, burst duration, concurrency, and busiest hours/days? What evidence supports the figures (logs, analytics, comparable load test, stakeholder estimate)? If unavailable, mark them unknown and propose how to measure or load-test. |
| Growth and seasonality | What launch campaign, seasonal peak, tenant onboarding, or expected growth could change traffic? State horizon and confidence; do not extrapolate a single monthly-user count into replica or instance counts. |
| Data volume and retention | What data is created per request, user, job, or day? Estimate record size, total initial data, monthly growth, file/object sizes, retention/deletion, and backup retention. Identify PII or sensitive data, region/residency constraints, and recovery point needs. |
| Synchronous behavior | Which work must finish before the API responds? What end-to-end and per-dependency latency targets matter (including p95/p99 where useful), timeout behavior, and caller retry behavior? Identify database calls and external dependencies on the critical path. |
| Asynchronous behavior | Which work can happen after responding (email, reports, media processing, event handling)? What queue/broker, delivery guarantee, ordering, idempotency, retry/backoff, dead-letter handling, maximum queue age, and user-visible status are required? What happens when the worker is unavailable or the queue grows? |
| Scheduled/background jobs | Which cron-like jobs or consumers run, how often, for how long, and with what CPU, memory, I/O, or parallelism needs? Can jobs overlap? Are they safe to retry? Do they need a singleton lock or checkpointing? |
| Availability and recovery | What downtime is acceptable, and when? What recovery time objective (RTO) and recovery point objective (RPO) are needed for the app and each data store? Is a single host acceptable? Who owns on-call, patching, restore tests, and incident response? |
| Cost and ownership | What is the monthly spend ceiling and billing currency? Which person/team pays and operates it? Which cost components need estimates and alerts? Is human approval required before scaling or spend increases? |
| Platform constraints | What cloud/account and region may be used? Are there existing resources, domain/DNS, networking, IAM, image registry, CI/CD, Terraform state, or provider restrictions? What must remain portable or be easy to copy to another repository? |

Keep four categories explicit in the brief: **measured workload**, **stakeholder targets**, **estimates/assumptions**, and **unknowns**. Ask follow-up questions when the answer could change the topology, data guarantees, security controls, service selection, or configuration values. Do not force irrelevant questions or invent DAU, request rates, payload sizes, SLOs, or capacity targets.

Only after the brief is reviewed should the deployment proposal map evidence to settings. Explain each proposed value and its source; label provisional values; specify a validation/load-test plan and the signals that would trigger adjustment. If workload evidence is insufficient, produce a discovery/measurement plan or a clearly non-production template with placeholders instead of pretending the YAML is production-ready.

### Portable deployment workflow

This workflow can assess the current repository or prepare deployment artifacts for another project. First identify the target repository, inspect its application and existing container/infrastructure files, and treat its own instructions and current state as authoritative. Do not copy example manifests, account identifiers, secret names, Terraform state assumptions, resource names, or provider-specific settings blindly. Separate reusable patterns from project-specific values. Produce a proposed inventory and changeset for review; when working in another project, keep outputs self-contained and document prerequisites, secrets, apply commands, verification, rollback, and cleanup. Database, CI/CD, dependency, cloud, permission, and deployment changes still require the relevant approval.

### Questions that can change the deployment choice

Ask the questions that affect this application; record unknowns instead of guessing.

- What is being deployed: one API, a frontend, workers, scheduled jobs, or other processes? Which containers already work locally, and what ports, health checks, startup commands, and persistent files do they require?
- What database and storage does the application need? Is local container storage currently being mistaken for durable production data? What backup, restore, retention, and migration behavior is required?
- What availability and recovery are acceptable? Can users tolerate cold starts, planned maintenance, a single-host outage, or a restore from backup? Who responds to incidents?
- What security boundaries apply to user data, network ingress, administrator access, credentials, and regulatory or residency requirements?
- What is the actual traffic shape (including peak concurrency and background work), expected growth, and evidence behind it? Keep measured values, stakeholder targets, estimates, and unknowns separate.
- What monthly budget and cost ceiling apply, including database, disk, backups, egress, DNS, load balancers, logs, and support? How will unexpected spend be detected and stopped?
- Who will patch the host or runtime, rotate secrets, review deploys, run migrations, monitor health, and restore data?
- How are images built, tagged immutably, stored, and rolled back? Which checks must pass before production traffic is switched?
- Does infrastructure need repeatable creation across environments, reviewable plans, drift detection, or team handover? If yes, an IaC tool such as Terraform may help. For one small host with few resources, documented provider CLI commands or a managed application platform may be simpler. Do not add Terraform solely because the application is containerized.
- Does the application need orchestration features such as multiple independently scaled workloads, scheduling, service discovery, rollout control, or self-healing across nodes? If not, Kubernetes may impose more operational and fixed cost than it solves.
- Is scaling driven by demand on the application, or by cluster capacity? Kubernetes HPA adjusts workload replicas using configured metrics; VPA recommends or adjusts Pod resource requests and limits according to its mode and may evict Pods. Neither is a substitute for measuring load, setting resource requests, or planning node capacity. Node autoscaling is a separate concern. Start without autoscaling when evidence does not justify it.

### Illustrative deployment paths

These are starting points, not universal recommendations. Verify current service limits, region availability, pricing, backup guarantees, and data-processing terms before choosing a provider.

| Path | Typical shape | Benefits | Costs and trade-offs |
|---|---|---|---|
| Free or near-free preview | Static frontend hosting plus a free application instance and a temporary/free database tier, where available | Useful for demos, learning, and validating a deploy workflow | Free tiers can sleep, expire, lack backups, have strict quotas, or change. Do not promise production durability or availability based on a free label. |
| Low-cost single host | One small VPS running Docker Compose behind a reverse proxy and TLS; database either on that host with explicit backup/restore practice or a managed database if the data warrants it | Predictable small footprint, low baseline cost, familiar container workflow; no Kubernetes required | Single-host failure and operator-owned patching, firewall, monitoring, database operations, backups, and recovery. Local disk is not a backup. |
| Managed application platform | Container image deployed to a provider's managed app service, with managed database/storage as needed | Less host maintenance and often a simple CLI or Git-based deploy path | Provider coupling, quotas and pricing; inspect persistence, scaling, networking, backup, and exit options. |
| AWS managed, modest scale | A container runtime such as App Runner or ECS/Fargate with managed database only when justified | Managed runtime and AWS identity/network integrations, with less cluster administration than EKS | Metered resources and supporting services can create a material baseline bill; estimate all components for the selected region and workload. |
| AWS Kubernetes | EKS plus worker capacity, registry, networking, ingress/load balancing, observability, and optional managed data services | Kubernetes control and workload scaling when portability or orchestration needs justify it | More components, operational skills, security surface, and fixed/variable cost. An idle small API may not benefit. |

For an application with around ten monthly users, first ask whether a cold start and single-instance recovery are acceptable and whether data can be safely backed up. A free preview or a small single-host deployment may be proportionate; user count alone does not establish that either meets production requirements. Compare current provider prices with a dated estimate rather than stating a universal cheapest provider. For example, Render documents that its free web services spin down after inactivity and that its free Postgres tier expires after 30 days and lacks backups; that makes it a preview option, not a durable production database ([current limitations](https://render.com/docs/free)). A low-cost VPS such as Hetzner is another candidate, with host operations remaining the application's responsibility ([provider plans](https://www.hetzner.com/cloud/)).

### Infrastructure and secret handling practices

- Keep the application image, infrastructure definitions, and deployment configuration distinct. Pin image tags or digests; avoid deploying mutable `latest` tags.
- Keep environment-specific configuration outside the image. Never commit credentials, state files, kubeconfig files, generated `.env` files, or real secret manifests.
- Prefer workload identity/instance roles over long-lived cloud keys. Grant least privilege and separate deploy permissions from runtime permissions.
- Use the provider's secret manager or Kubernetes Secret integration with encryption and access controls. Avoid putting secret values directly in shell arguments, which can persist in shell history or process listings. Use secure prompts, protected files/stdin, or the provider's supported secret input mechanism; do not print secrets in logs.
- Make database migrations explicit and ordered with application rollout. Plan a tested backup and restore path before storing production data.
- Make destructive infrastructure actions and production deploys reviewable: inspect the Terraform plan or provider CLI target and current account/region, confirm the affected resources, and preserve rollback options.
- Use Terraform when repeatability, peer review, state/drift management, or multi-environment consistency justifies its state and workflow. Protect remote state with access control, encryption, locking, and backups; never commit state or plan files containing sensitive values.
- Begin with health checks, logs, a spend alert/budget, and a documented recovery procedure appropriate to the selected path. Add metrics, tracing, redundancy, and autoscaling when requirements or observations justify them.

### Example for Kubernetes Task API

The separate `kubernetes-task-api` learning project can be used as an illustrative input when attached or accessible in the working environment. Its documented setup includes a FastAPI container, a Compose frontend/API arrangement, Kubernetes manifests, and Terraform that manages an existing EKS node group rather than creating a complete environment. Its README also describes in-memory local Compose storage and a PostgreSQL/RDS Kubernetes configuration. Treat these as example-specific facts to verify against the current files before proposing deployment changes; do not assume the Terraform directory creates the cluster or network. The single-host path would need a deliberate durable database and backup design, while the EKS path should account for cluster, node, networking, load-balancer, database, and observability costs. Neither path should be applied without an explicit choice and review of the exact plan.

For guided work, the existing `platform_devops` agent should orchestrate selectable skills for workload discovery/configuration, simple low-cost deployment, and scalable AWS deployment. It must complete the discovery brief before proposing concrete resource values and leave the route selection to the human. The skill/agent registration remains pending because this environment currently exposes `.agents/` as read-only.

## Questions to answer

- Is this the intended environment, and are its security and privacy controls ready?
- Who owns deployment, support, and recovery?
- How will users gain access and know how to use the solution?
- How will deployment success or failure be recognized?

## Outputs

- A solution available to intended users in the agreed environment.
- Deployment and ownership information that enables [Observe](07-observe.md).

## Tools

No course-specific tools have been recorded yet. Add tools with their purpose, access needs, and environment constraints.
