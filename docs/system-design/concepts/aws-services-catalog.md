# AWS Services: Learning Catalog

This is a curated, plain-language map of the AWS service landscape for architecture discovery. AWS offers hundreds of services and changes names, regions, availability, and lifecycle over time; this page explains common architectural building blocks and links to AWS's live [services by category directory](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/amazon-web-services-cloud-platform.html), which is the authority for the complete current catalog. It is not a promise that every service listed is available in every Region or account.

Use this catalog to ask better questions, not to select a service by name. Start with the application's purpose, flows, workload, data, quality needs, security, operating skills, and budget. See [AWS architecture: learn and evaluate](aws-architecture.md) and the [deployment decision guide](../framework/forward-deployment-engineering/06-deploy.md#deployment-decision-guide).

## Compute, containers, and application hosting

| Service | What it is for | Ask before choosing |
|---|---|---|
| Amazon EC2 | Virtual machines with control over operating system and instance configuration. | Do you need host-level control and can you patch and operate hosts? |
| AWS Lambda | Runs functions in response to requests, schedules, and events. | Is work bounded and compatible with its runtime, duration, concurrency, and event model? |
| Amazon ECS | Schedules and manages containerized tasks and services. | Do you want AWS-native container orchestration, and who operates deployments and scaling? |
| AWS Fargate | Serverless compute capacity for ECS tasks or EKS pods; it is not itself a Kubernetes distribution or image registry. | Do you want to run containers without managing EC2 hosts, and is its capacity/cost model suitable? |
| Amazon EKS | Managed Kubernetes control plane for Kubernetes clusters. | Is Kubernetes compatibility or an existing platform need worth cluster, networking, upgrades, and operations? |
| Amazon ECR | Managed registry for container images and artifacts. | Where should built images be stored, scanned, tagged, and accessed by deploy identities? |
| AWS App Runner | Managed path to build/deploy web services and APIs from source or a container image. | Does its supported deployment model and control surface fit the app? Compare with ECS/Fargate and other hosting. |
| AWS Elastic Beanstalk | Managed application deployment environment over AWS resources. | Do its supported platform and operational model fit, or do you need more explicit infrastructure control? |
| Amazon Lightsail | Simplified bundles for virtual servers and selected app/database/networking resources. | Is simplicity more valuable than granular service composition and control? |
| AWS Batch | Schedules batch computing jobs over managed compute capacity. | Are jobs queueable, non-interactive, and tolerant of scheduled execution? |
| AWS Outposts / Local Zones | AWS infrastructure/service placement in customer sites or metro locations. | Is a specific data locality, latency, or on-premises requirement documented? |

## Storage, backup, and file transfer

| Service | What it is for | Ask before choosing |
|---|---|---|
| Amazon S3 | Object storage for files, backups, data lakes, and static assets. | What are access patterns, lifecycle, retention, versioning, encryption, and public access controls? |
| Amazon EBS | Block volumes attached to EC2 instances. | Does a VM need persistent block storage and what backup/IO profile applies? |
| Amazon EFS | Managed shared NFS file storage for Linux workloads. | Do multiple compute clients need shared POSIX-style files? |
| Amazon FSx | Managed file systems for selected Windows, Lustre, NetApp, and OpenZFS needs. | Is a specific file protocol or performance/compatibility requirement present? |
| AWS Backup | Central policy and orchestration for backups across supported AWS resources. | Which resources, retention, restore tests, and cross-account/region controls are required? |
| AWS DataSync | Moves data between on-premises, edge, and AWS storage endpoints. | Is managed, repeatable bulk or scheduled data movement needed? |
| AWS Storage Gateway | Connects on-premises applications to selected AWS storage services. | Must existing workloads retain a local storage interface while using cloud storage? |

## Databases, cache, and search

| Service | What it is for | Ask before choosing |
|---|---|---|
| Amazon RDS | Managed relational databases for supported engines. | Do relational queries, transactions, constraints, or existing SQL skills fit the domain? |
| Amazon Aurora | AWS relational database compatible with selected MySQL/PostgreSQL patterns. | Do its availability, performance, compatibility, and price characteristics justify it over RDS or another option? |
| Amazon DynamoDB | Managed key-value/document database. | Can access patterns and partition keys be designed up front, and what consistency/transaction behavior is needed? |
| Amazon ElastiCache | Managed in-memory caching/data structures for supported engines. | Is a measured latency/load issue worth cache invalidation and another stateful dependency? |
| Amazon MemoryDB | Durable in-memory database compatible with Valkey/Redis OSS APIs. | Is this data store, rather than a rebuildable cache, required by the workload? |
| Amazon DocumentDB | Managed document database with MongoDB compatibility. | Have required API/version compatibility and query behavior been verified? |
| Amazon Neptune | Managed graph database. | Are traversals and graph relationships central enough to justify graph storage? |
| Amazon Keyspaces | Managed Apache Cassandra-compatible wide-column database. | Do Cassandra-compatible workloads and partition-oriented access patterns fit? |
| Amazon Timestream | Time-series storage and analysis for time-stamped data. | Are time-series ingestion and retention/query patterns a real requirement? |
| Amazon OpenSearch Service | Managed search, log analytics, and observability workloads. | Is search/analytics needed beyond the authoritative database? Plan indexing, retention, and access control. |

## Networking, DNS, APIs, and edge

| Service | What it is for | Ask before choosing |
|---|---|---|
| Amazon VPC | Isolated network boundary for AWS resources. | Which subnets, routes, ingress, egress, and isolation boundaries are needed? |
| Elastic Load Balancing (ALB/NLB/GWLB) | Distributes traffic across targets at application, network, or appliance layers. | What protocols, routing, TLS, health checks, and target types are required? |
| Amazon API Gateway | Managed API front door for supported HTTP, REST, and WebSocket APIs. | Are its API lifecycle, auth integration, throttling, or request features needed versus load-balancer ingress? |
| Amazon Route 53 | DNS, domain routing, and selected health-based routing functions. | Who owns the domain and what routing/failover behavior is needed? |
| Amazon CloudFront | Content delivery network and edge distribution for web content and APIs. | Are geographic distribution, caching, or edge security requirements present? |
| AWS Global Accelerator | Static anycast entry and traffic routing over AWS's global network. | Is global endpoint performance/failover worth the added service and cost? |
| AWS PrivateLink | Private connectivity to supported services across VPC boundaries. | Must consumers access a service privately without general network peering? |
| AWS Transit Gateway / Cloud WAN | Connects multiple networks at scale. | Is multi-VPC or multi-site connectivity complex enough to justify central network management? |
| AWS Direct Connect / Site-to-Site VPN | Private dedicated connectivity or encrypted tunnels between networks and AWS. | What bandwidth, reliability, setup, and failover expectations apply? |
| AWS WAF / Shield | Web request filtering and DDoS protection capabilities. | Which threat model, exposed endpoints, and protection requirements apply? |
| AWS Network Firewall | Managed network traffic filtering for VPCs. | What network-level policy and inspection are required? |

## Messaging, event routing, and workflows

| Service | What it is for | Ask before choosing |
|---|---|---|
| Amazon SQS | Managed message queues that buffer work for consumers. | Can work be asynchronous? What delivery, visibility, retry, ordering, idempotency, and DLQ behavior is required? |
| Amazon SNS | Pub/sub topics that fan notifications out to subscribers. | Must one event/notification reach multiple subscribers? Does each need a separate queue/backlog? |
| Amazon EventBridge | Event buses and rules route events to targets. | Do producers need decoupled event routing, filtering, and managed integrations? |
| AWS Step Functions | Coordinates multi-step workflows with state, retries, and branching. | Is orchestration clearer than hidden control flow in a worker or service? What state and recovery are needed? |
| Amazon MQ | Managed broker service for selected ActiveMQ/RabbitMQ patterns. | Is protocol or broker compatibility needed, and can the team operate broker concepts? |
| Amazon Managed Streaming for Apache Kafka (MSK) | Managed Kafka clusters and compatible streaming options. | Do replayable ordered partitioned streams and Kafka compatibility justify cluster/consumer complexity? |
| Amazon Kinesis Data Streams | Ingests and processes streaming records. | Is continuous stream processing needed rather than a queue or event bus? |
| Amazon Data Firehose | Delivers streaming data to configured destinations. | Is managed delivery/buffering to a destination enough without owning stream consumers? |

## Analytics, data integration, and business intelligence

| Service | What it is for | Ask before choosing |
|---|---|---|
| AWS Glue | Data integration, ETL, catalog, and related serverless data processing capabilities. | What sources, transformations, schedules, schemas, and governance are required? |
| Amazon Athena | SQL queries over supported data in S3 and connected sources. | Is querying a data lake enough, and how will data layout and scan cost be managed? |
| Amazon Redshift | Cloud data warehouse and analytics platform. | Are analytical workloads, concurrency, and data modeling distinct from operational database access? |
| Amazon EMR | Managed big-data frameworks on AWS. | Do required frameworks or processing control exceed simpler managed ETL/query options? |
| Amazon QuickSight | Business intelligence dashboards and analysis. | Who needs reports, governed datasets, and sharing, and what refresh behavior is acceptable? |
| AWS Lake Formation | Permissions and governance for supported data lake patterns. | Is centralized fine-grained data access needed across teams and datasets? |
| AWS Database Migration Service (DMS) | Migrates database data, including supported ongoing replication patterns. | What engine pair, downtime window, validation, and cutover plan are required? |

## AI and machine learning

| Service | What it is for | Ask before choosing |
|---|---|---|
| Amazon Bedrock | Managed access to foundation models and related generative AI capabilities. | What evidenced outcome needs a model, what data is authorized, how are outputs evaluated, and what authority/human controls apply? |
| Amazon SageMaker AI | Builds, trains, deploys, and manages machine-learning models and workflows. | Is custom model development/lifecycle needed, or is a managed foundation model/API sufficient? |
| Amazon Textract | Extracts text and structured information from documents. | Is document extraction a real capability need, and how will accuracy be checked? |
| Amazon Rekognition | Image and video analysis capabilities. | What specific visual task and human/error controls are required? |
| Amazon Transcribe / Polly / Translate | Speech-to-text, text-to-speech, and machine translation. | Which modality, language, latency, privacy, and quality needs apply? |
| Amazon Comprehend | NLP analysis for text such as entities, sentiment, and classification. | Does a supported NLP task solve the problem better than simpler code or a foundation model? |
| Amazon Lex | Builds conversational interfaces using speech/text intents. | Is an intent-based bot appropriate, and what channels and handoffs are needed? |
| Amazon Q Developer / Q Business | AWS's developer assistance and enterprise information assistant offerings. | What product, access controls, connected data, and current availability fit the use case? Verify current offering names and terms. |

## Identity, security, and governance

| Service | What it is for | Ask before choosing |
|---|---|---|
| AWS IAM | Identities and permissions for AWS API access. | Which principal needs which least-privilege actions on which resources? Prefer temporary role credentials. |
| AWS IAM Identity Center | Workforce access and account access management. | How do people sign in and receive role-based access across accounts? |
| Amazon Cognito | User sign-up/sign-in and identity federation for applications. | Do app users need managed identity flows, and how will application authorization be enforced? |
| AWS Secrets Manager | Stores and manages secret values and optional rotation workflows. | Which secrets need controlled retrieval/rotation? Never commit credentials. |
| AWS Systems Manager Parameter Store | Stores configuration and parameter values, with selected encryption features. | Is this configuration or secret lifecycle better served here or in Secrets Manager? |
| AWS KMS | Creates and manages cryptographic keys for supported AWS integrations and APIs. | Who can use/manage keys, and what encryption/lifecycle/audit policy is required? |
| AWS Certificate Manager (ACM) | Manages certificates for supported AWS services. | Which service terminates TLS and how is certificate validation/renewal handled? |
| AWS CloudTrail | Records AWS account/API activity for audit and investigation. | Which accounts, regions, retention, and alerting are covered? |
| AWS Config | Records resource configuration and evaluates rules over time. | Which configuration changes or compliance rules must be tracked? |
| Amazon GuardDuty | Threat detection from supported account and workload signals. | What findings need triage and response ownership? |
| Amazon Inspector | Vulnerability and exposure findings for supported workloads. | Which images, instances, or functions are in scope and how are findings fixed? |
| Amazon Macie | Discovers and helps protect sensitive data in S3. | Is sensitive-data discovery in S3 required and how will findings be handled? |
| AWS Security Hub | Aggregates security posture and findings across supported sources. | Who owns prioritization, integrations, and remediation? |
| AWS Organizations / Control Tower | Multi-account governance and landing-zone controls. | Is multi-account governance needed, and who owns account policy and operations? |

## Operations, deployment, and cost management

| Service/tool | What it is for | Ask before choosing |
|---|---|---|
| AWS CloudFormation | AWS-native declarative infrastructure provisioning. | Is an AWS-native template workflow suitable for the team and resource set? |
| AWS CDK | Defines infrastructure in programming languages and synthesizes CloudFormation. | Does code-based abstraction help, and can the team review synthesized changes? |
| Terraform | Third-party infrastructure-as-code tool from HashiCorp, not an AWS service. | Does multi-provider support or existing team practice justify provider/state management? |
| AWS Systems Manager | Fleet operations, automation, session access, and parameter capabilities. | Which operational tasks and managed-node access needs apply? |
| Amazon CloudWatch | Metrics, logs, alarms, dashboards, and observability features. | What signals identify user-impacting failures and who responds? Set retention intentionally. |
| AWS X-Ray | Distributed tracing for supported instrumented applications. | Which cross-service latency/failure paths need traces? |
| AWS Health | Account/service health events relevant to operations. | How will events be routed and acted on? |
| AWS Budgets / Cost Explorer | Budget thresholds, cost visibility, and usage analysis. | Who receives alerts and what action follows unexpected spend? |
| AWS Pricing Calculator | Estimates service cost from explicit inputs. | Are Region, usage, retention, transfer, and support assumptions clear? Estimates are not bills. |
| AWS Well-Architected Tool | Records workload reviews against Well-Architected questions. | Who owns review actions and verifies remediation? |

## Migration, hybrid, developer, and edge services

| Service | What it is for | Ask before choosing |
|---|---|---|
| AWS Application Migration Service | Replicates and migrates supported source servers to AWS. | Is server rehosting the chosen migration path? |
| AWS Migration Hub | Tracks migration progress across supported tools. | Does a multi-workload migration need a central view? |
| AWS Transfer Family | Managed file transfer protocols backed by AWS storage/workflows. | Must external partners use SFTP/FTP/FTPS/AS2-style transfer? |
| AWS Snow Family | Physical devices for selected edge/data transfer use cases. | Is network transfer infeasible or is edge processing needed? |
| AWS CodeBuild / CodePipeline / CodeDeploy | Build, pipeline orchestration, and deployment services. | Do these integrate with the team's repository, approvals, and release controls? Check current product availability/roadmap. |
| AWS IoT Core | Connects and manages IoT devices and messages. | Are device identity, protocols, lifecycle, and telemetry in scope? |
| AWS IoT Greengrass | Runs selected AWS IoT functionality on edge devices. | Is local device/edge execution needed during cloud disconnection? |
| AWS Local Zones / Wavelength | Places selected compute services closer to users or telecom networks. | Is measured latency or locality need sufficient to justify special placement? |

## Choosing and deploying from the catalog

A service name is not a deployment plan. First collect the project's traffic shape and peaks, payload/data growth, monthly active and concurrent use, job frequency, synchronous versus asynchronous paths, latency, availability/recovery, Region, data protection, operator skills, and cost ceiling. Mark unknowns; do not invent YAML values.

Then select a deployment path based on requirements:

- **Container registry:** Amazon ECR stores images. Build and test locally, create a repository, authenticate with a short-lived registry token, tag, and push. The AWS CLI can create the repository; Docker or a compatible OCI client pushes the image.
- **Containers without Kubernetes:** ECS with Fargate runs containers without managing EC2 hosts; compare its operations and capacity pricing with App Runner, Lightsail, or other suitable hosting.
- **Kubernetes:** EKS can host Kubernetes, but creating a cluster also requires suitable VPC/subnets, IAM roles, cluster access, node/pod capacity, add-ons, ingress, secrets, monitoring, upgrades, and ongoing cost. `kubectl` deploys Kubernetes resources after cluster access is configured; EKS cluster creation alone does not deploy an application.
- **AMI:** Amazon EC2 can create an EBS-backed AMI from an existing instance. An AMI is a machine image for launching EC2 instances; it is not a container registry, Kubernetes image, or general application deployment package.
- **Infrastructure as code:** CloudFormation/CDK or Terraform can define repeatable infrastructure. Review plans/changes, state, policies, secrets, and rollback before applying.

Illustrative command shapes (placeholders only; these are not executed here):

```sh
# Check which AWS identity the active CLI credentials represent
aws sts get-caller-identity

# Create a private ECR repository
aws ecr create-repository --repository-name my-app --region <region>

# Create an AMI from a selected EC2 instance
aws ec2 create-image --instance-id <instance-id> --name my-app-image --region <region>

# After EKS prerequisites and IAM are prepared, create a cluster via eksctl
eksctl create cluster --name my-app --region <region> --version <supported-version>
```

Commands that create resources can incur charges and need appropriate IAM permissions, account/Region selection, reviewed configuration, and explicit approval before execution. AWS account ID identifies the account; it is not an access credential. Use an approved sign-in method such as IAM Identity Center or role-based temporary credentials, and never put access keys in source, chat, images, or committed files.

## Official references

- [AWS services by category](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/amazon-web-services-cloud-platform.html)
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [AWS Cloud Control API supported resource types](https://docs.aws.amazon.com/cloudcontrolapi/latest/userguide/supported-resources.html) - this covers only Cloud Control API support, not every AWS service/API.
- [AWS Pricing](https://aws.amazon.com/pricing/)
- [AWS Pricing Calculator](https://calculator.aws/)

## AWS MCP servers and AWS Emulator are different tools

[MCP (awslabs/mcp)](https://github.com/awslabs/mcp) is a collection of Model Context Protocol servers that expose selected AWS knowledge and workflows to compatible AI clients. It is not one universal server automatically connected to this repository. The repository currently lists general AWS API, AWS Knowledge/Documentation, IaC, EKS, ECS, Finch/ECR, Serverless/SAM, pricing, database, monitoring, messaging, and other domain-specific servers. Availability and deprecation status change; consult the live repository list before enabling one. AWS's repo says its servers are designed for stdio transport in the documented version. A server only works after the client installs/configures it, it has valid AWS authentication if needed, and its IAM principal is authorized. The AWS API MCP server's reach is constrained by those IAM permissions; treat write-capable tools as operational access, not merely help text. The AWS Knowledge/Documentation server can inform recommendations but cannot itself deploy.

[AWS Emulator](https://github.com/aws/aws-emulator) is for local development and testing against emulated AWS APIs. It redirects CLI/SDK calls to a local emulator, so they affect emulated resources rather than the real AWS account; it does not require an AWS account for that local mode. AWS explicitly says it is for building/testing, not production or security testing. It emulates a subset of AWS APIs; check its current supported service/API list and fidelity before relying on a test. It does not create cloud infrastructure or deploy the production application.

| Need | Suitable path |
|---|---|
| Learn what a service does / check current AWS docs | AWS documentation or a documentation/knowledge MCP server |
| Generate and review reusable infrastructure | AWS IaC MCP guidance plus CloudFormation/CDK or Terraform; inspect the diff/plan before apply |
| Test application integrations without provisioning AWS | AWS Emulator for the APIs it currently supports, plus ordinary unit/contract tests |
| Create an ECR repository, AMI, EKS/ECS resources, or other real resources | AWS CLI/SDK or an installed execution-capable MCP server with configured credentials and least-privilege IAM; review the exact changes and approve before execution |

MCP makes interaction conversational; it does not remove AWS prerequisites, IAM, Region/network design, cost, review, or operational responsibility. It also does not make every service available from one tool. For reliable repeat deployments, use versioned infrastructure-as-code and a reviewed pipeline; direct commands are useful for controlled one-off operations, discovery, and learning.
