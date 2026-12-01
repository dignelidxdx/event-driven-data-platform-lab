# 3. Analyze Architecture and Failure Behavior

Trace critical requests and data flows through components and dependencies, then reason about how failures propagate. Include technical and sociotechnical contributors: systems fail through interactions among software, people, processes, and external services.

## Trace failure and recovery paths

Examine dependency guarantees and limits, shared resources, failure domains, timeouts, retries, overload, graceful degradation, load shedding, and capacity. Consider partial failures, saturation, invalid inputs, and loss of important dependencies. Identify how impact is contained and what users experience.

For data, consider integrity, security, availability, retention, replication, backup and restore, and replay. Replication is not a substitute for a recoverable backup. Establish RPO and RTO only with responsible owners, and seek evidence from restore or recovery exercises. Assess whether the design can recover within agreed objectives.

## Questions to explore

- What could interrupt a critical journey, and what would users or data experience?
- Which dependency or shared resource could amplify load or become a failure concentration?
- How does the system behave during partial failure, saturation, bad input, or dependency loss?
- How are failure domains isolated, and what can be degraded or shed safely?
- Which data must remain correct, private, available, or recoverable?
- Have restores, replay, or recovery procedures been exercised, and what evidence supports the claims?

## Capture

Record critical paths and dependencies, plausible failure scenarios and impact, containment and degradation behavior, capacity concerns, data protection and recovery expectations, evidence, assumptions, and open design decisions.

## Output

A risk-focused view of failure propagation and recovery, with design questions and experiments assigned to owners.
