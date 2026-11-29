# Reliability and Metrics

Define what users experience, how the system will be observed, and how it should behave when dependencies fail. Metrics need a population, time window, and interpretation to be useful.

## SLI, SLO, and SLA

- **SLI:** a measured indicator of service behavior, such as the fraction of valid requests meeting a latency threshold.
- **SLO:** an internal objective for an SLI over a stated window.
- **SLA:** an external commitment with defined scope and consequences, when one exists.

Do not treat the terms as interchangeable. A target should specify eligible events, exclusions, aggregation window, and data source.

## Recovery and incident measures

- **RPO:** maximum acceptable data loss measured in time.
- **RTO:** target time to restore service after disruption.
- **MTTR:** mean time to restore or repair, with the chosen meaning stated explicitly because organizations use the acronym differently.
- **MTTD:** mean time to detect an incident. MTTI may mean mean time to identify or investigate in some teams; define it locally before using it.

Use workload and business impact to set targets. Pair metrics with alerting, runbooks, ownership, and recovery exercises; a dashboard alone does not establish operational readiness. See the [reliability review](../artifacts-and-templates/reliability-review.md) and [runbook](../artifacts-and-templates/runbook.md).

## Circuit breaker

A circuit breaker protects a caller from repeatedly waiting on a dependency that is failing or responding too slowly. It has three states:

- **Closed:** calls pass through; qualifying failures are counted in a configured window.
- **Open:** calls fail fast (or follow an explicit fallback) until a cooldown expires.
- **Half-open:** a limited number of probe calls check recovery. Success closes the circuit; failure opens it again.

Use it around a remote or otherwise slow dependency when repeated calls can consume worker capacity or amplify an outage. It complements a bounded retry policy: retries handle brief, isolated failures, while the breaker stops retries and new calls from piling onto a dependency that remains unhealthy. Keep retries bounded and coordinated with the breaker, and preserve idempotency when retrying writes. A breaker does not persist or replay work; queue retention, dead-letter handling, and operator reprocessing remain separate responsibilities.

Choose the failure window, threshold, cooldown, probe limit, timeout, and fallback from measured dependency behavior and recovery needs. Do not count caller validation errors as dependency failures. Expose state transitions, rejected calls, probe outcomes, and dependency latency/error rates with dependency and operation labels; avoid high-cardinality request identifiers as metric labels. Define whether an open circuit delays queued work, routes it to a recoverable failure path, or uses a safe fallback. Do not silently drop accepted work.

For the [event-driven data platform example](../../examples/end-to-end/04-code-and-testing.md), a proposed breaker can wrap the analytical-store adapter in the processing worker. An open circuit should leave the batch recoverable through the existing retry/dead-letter and reprocessing policy; it must not acknowledge a successful projection. Thresholds and timing remain configuration decisions until representative failure and recovery experiments provide evidence.
