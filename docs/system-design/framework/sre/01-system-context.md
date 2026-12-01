# 1. Understand the System and Its Context

Start with the outcome the system is meant to provide. Reliability assessment needs a clear view of users, critical journeys, boundaries, workload, constraints, and ownership before it can make useful claims about risk.

## Establish the context

Identify the users and stakeholders, the outcomes they depend on, and the critical journeys in scope. Describe the system boundary and the services, teams, providers, and data stores it depends on. Include business, security, privacy, regulatory, and data constraints that may affect design or operation.

Describe workload using measured data where available, including its source, time range, and conditions. Keep stakeholder targets, estimates, assumptions, and unknowns separate. For a new system, identify workload and operating conditions that still need validation rather than treating them as production facts.

## Questions to explore

- What user or business outcome must this system reliably provide?
- Who are the users, stakeholders, and accountable owners?
- Which user journeys are critical, and how would users experience failure?
- What is inside the system boundary, and which dependencies or teams are outside it?
- What workload evidence exists, and under what conditions was it collected?
- Which constraints or assumptions could change the reliability assessment?

## Capture

Record the assessment scope, context and boundary, critical journeys, owners and dependencies, workload evidence and provenance, constraints, assumptions, and unknowns. Mark each statement as a measured fact, stakeholder objective, estimate, assumption, or unknown.

## Output

A reviewed context statement that lets the SRE and stakeholders agree what system and user outcomes the remaining steps assess.
