# Capacity Estimation Checklist

Use this checklist before selecting infrastructure or implementing a system whose workload could affect architecture, cost, or operational risk. Apply it to each important user or business flow (for example, upload media, view a product, or process an order), not only to the whole application. Unknown values are valid findings: label them, identify how to measure them, and avoid turning guesses into commitments.

Capacity estimates support the [System Design Process capacity and quality attributes stage](../framework/system-design-process/04-capacity-and-quality-attributes.md) and the [Delivery Framework deep dives](../framework/delivery-framework/06-deep-dives.md). They are decision inputs, not a requirement to add infrastructure.

## 1. Scope the workload

- [ ] Name the flow, user outcome, and components in scope.
- [ ] State the time horizon (launch, expected growth, and any known seasonal/event peak).
- [ ] Separate interactive requests, background jobs, scheduled work, and long-lived connections.
- [ ] Identify user groups, regions, tenants, and public versus authenticated traffic where relevant.
- [ ] Record each input as measured, stakeholder target, estimate, or unknown, with source, date, and confidence.
- [ ] Capture normal, peak, burst duration, peak-to-average ratio, and growth assumptions; do not use an average alone.

| Input | Typical | Peak/burst | Growth or horizon | Evidence, date, confidence |
|---|---:|---:|---|---|
| | | | | |

## 2. Estimate users and request/event throughput

- [ ] Record DAU (unique active users per day) and MAU (unique active users per month) only when they are meaningful and supported by product analytics or an explicit assumption. They describe active-user counts, not requests per second.
- [ ] Estimate requests/events per active user per time window for each flow; separate read/write and synchronous/asynchronous work.
- [ ] Convert volume to average rate and estimate peak rate using a stated peak factor and time window.
- [ ] Include retries, fan-out, polling, callbacks, batch jobs, and internal service calls where they add load.
- [ ] Estimate concurrent requests, workers, or connections from arrival rate and time spent in the system; validate with observed latency or representative tests.
- [ ] For queues/streams, estimate enqueue rate, consume rate, backlog growth during an outage or slowdown, acceptable lag, retention, and catch-up time.

Document formulas and units. Example relationships (not targets): `average requests/s = requests in window / seconds in window`; `peak requests/s = average requests/s × evidenced peak factor`; `concurrency ≈ arrival rate × average time in system`. Use consistent units and state where the approximation may fail.

## 3. Estimate data, storage, and memory

- [ ] Record payload sizes (typical and large), metadata size, and expected size distribution for text, images, video, or other content.
- [ ] Estimate new records/objects per day and retained data over the chosen horizon.
- [ ] Include indexes, replicas, versions, temporary files, backups, logs, and safety overhead where applicable; state whether each is included.
- [ ] Separate hot, warm, archival, and disposable data; record retrieval, retention, deletion, and recovery needs.
- [ ] Estimate working-set memory and cacheable data separately from durable storage. Identify cache hit-ratio and freshness goals as assumptions to validate.
- [ ] For in-memory workloads, include per-request/per-worker memory, concurrency, runtime overhead, and garbage-collection behavior where the runtime uses a garbage collector.

Example relationship: `raw storage growth = objects/day × average bytes/object × days retained`. Add indexes, versions, replicas, and backups explicitly rather than hiding them in an unexplained multiplier.

## 4. Estimate network and bandwidth

- [ ] Estimate inbound and outbound bytes by flow, including request/response payloads, media, replication, and inter-service traffic when known.
- [ ] Convert transferred bytes over a time window to average and peak bandwidth; state units (B/s, MB/s, or bits/s).
- [ ] Identify payload limits, long-lived connections, geographic distance, and latency-sensitive paths.
- [ ] Separate cacheable public/static content from personalized or frequently changing responses; estimate cacheability and origin reduction only when evidence exists.
- [ ] For uploads/downloads, decide whether content should pass through the application or move directly between client and object storage, based on security, size, throughput, and operational constraints.

## 5. Translate estimates into quality and failure constraints

- [ ] Define latency objectives by user-visible flow (including percentile and measurement boundary), availability, durability, and freshness where required.
- [ ] State acceptable data loss and recovery time (RPO/RTO) when relevant.
- [ ] Identify bottlenecks and limits to validate: CPU, memory/GC, database reads/writes and connections, disk/IO, network, provider quotas, worker concurrency, queue lag, and third-party dependencies.
- [ ] Estimate behavior during a dependency outage or traffic burst: backlog, retry amplification, backpressure, degradation, and recovery/catch-up time.
- [ ] Identify security, privacy, residency, retention, and access constraints that affect placement, replication, caching, and logs.
- [ ] Identify runtime concerns that can invalidate a design: data races, unsafe memory access in applicable languages, connection/resource leaks, and unbounded work.

## 6. Use findings to compare strategies

For each candidate, state the triggering evidence, expected benefit, new failure/consistency/operational costs, and a validation signal. Do not select a technology just because an estimate exists.

| Finding or constraint | Strategy to evaluate | Trade-off or validation question |
|---|---|---|
| Repeated reads of data that tolerates bounded staleness | Cache-aside, application cache, or CDN for cacheable content | What are hit ratio, invalidation/freshness rules, privacy boundaries, and origin behavior on a miss? |
| Large media payloads or high origin egress | Object storage and direct upload/download; CDN if suitable | How are authorization, upload completion, scanning, lifecycle, and cache invalidation handled? |
| Slow work can finish after the user response | Queue or event-driven worker | What are duplicate handling, idempotency, retry/DLQ, ordering, backlog, and user-visible completion semantics? |
| Sustained work rate approaches worker capacity | Bounded concurrency, batching, autoscaling, or more efficient processing | Can downstream systems handle added concurrency? How quickly can backlog recover? |
| Database reads dominate or require different read shape | Query/index tuning, pagination, materialized view, read model, or CQRS | What are freshness, write amplification, consistency, and maintenance costs? |
| One resource is saturated while other layers have headroom | Scale or optimize the constrained component | Validate with profiles/load tests; does the next dependency become the bottleneck? |
| Workload is uncertain or highly variable | Load test, prototype, staged rollout, or defer commitment | What measurement would resolve the uncertainty before choosing managed capacity? |

## 7. Record decisions and validation

- [ ] List the top assumptions that could change the architecture and how/when each will be measured.
- [ ] Identify a representative load, stress, spike, and/or soak test and the metrics that determine success.
- [ ] Define the signal and threshold that would trigger a strategy change; keep unknown targets explicitly open.
- [ ] Record selected and rejected options, rationale, owner, and revisit condition in an [ADR](architecture-decision-record.md) when the choice is consequential.
- [ ] Link test results, dashboards, or production measurements and revise the estimate as evidence changes.

## Estimate summary

| Measure | Typical | Peak | Assumption/source | Confidence | Decision it may affect |
|---|---:|---:|---|---|---|
| Active users (DAU/MAU, if meaningful) | | | | | |
| Requests/events per second | | | | | |
| Concurrent requests/connections/workers | | | | | |
| Data stored and growth | | | | | |
| Working-set memory/cache | | | | | |
| Inbound/outbound bandwidth | | | | | |
| Queue/stream lag and recovery | | | | | |

### Open questions and next evidence

- Question, owner, evidence needed, and date to revisit:
- Question, owner, evidence needed, and date to revisit:
