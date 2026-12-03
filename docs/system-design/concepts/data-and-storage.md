# Data and Storage

Choose data models and storage behavior from access patterns, consistency needs, retention, scale, and operational constraints. Keep the domain model separate from vendor-specific persistence details where that boundary helps the application.

## ACID transactions

Atomicity, consistency, isolation, and durability describe properties of database transactions. Understand the database's isolation level and transaction scope; ACID does not automatically cover a workflow spanning independent services.

## Data workloads and trade-offs

**OLTP** (Online Transaction Processing) describes operational workloads: many small reads and writes that serve application actions, often looking up or changing individual records. **OLAP** (Online Analytical Processing) describes analytical workloads: queries that aggregate or explore many records, often to understand history or inform decisions. These are workload categories, not roles, principles, or a requirement to use separate databases. A single system may serve both when its workload and isolation needs allow it.

For example, creating an order is an OLTP operation; calculating monthly sales across orders is OLAP. Frontends present user interfaces and may keep local state; backend services handle shared requests and data. Analysts and data scientists commonly consume analytical data, while data and analytics engineers help move and shape it. Team size may mean one person covers several roles.

**ETL** (Extract, Transform, Load) transforms data before loading it into its destination. **ELT** (Extract, Load, Transform) loads data first and transforms it there. They are data movement patterns, often used to prepare operational data for analysis. Choose based on the destination, freshness, governance, and recovery needs.

A **data warehouse** organizes prepared data for analytical queries across sources. A **data lake** stores data in varied formats for later processing. **Systems of record** hold authoritative facts; **derived data** includes caches, indexes, projections, aggregates, and models computed from other data. For each copy, identify its source, update path, and rebuild or correction process.

Before adding a specialized store or pipeline, ask who needs the data, for what action or decision, how fresh it must be, what workload it serves, and where the authoritative fact lives. Consider separating analytical work when its query cost, access requirements, source-combination needs, or interference with operational service justify it.

Architecture choices also include a single node or distributed system, managed cloud service or self-hosting, and retaining or deleting data. Compare them against the workload, recovery needs, team operations, cost, provider limits, privacy, and deletion obligations. Start with the simplest option that meets stated needs; distribution and specialized components add failure, consistency, update, and observability work. Use [data flow](../framework/delivery-framework/04-data-flow.md) to trace copies and transformations and [options and trade-offs](../framework/system-design-process/05-options-and-trade-offs.md) to compare alternatives.

### Illustrative commerce example

An order service records an order in its database, the system of record. A customer viewing one order is an operational point query. A monthly sales report is an analytical aggregate. A search index or cached order summary is derived data and needs an update or rebuild path. A separate warehouse or stream is appropriate only when the reporting workload, freshness, and operational impact justify it. This is an illustrative scenario, not a claim about the lab's implemented behavior.

## Schema evolution and migrations

Use backward-compatible changes when producers and consumers deploy at different times. Expand-and-contract, backfills, migration ordering, and lock behavior should be considered for live data changes.

## Query plans

`EXPLAIN` or a database equivalent shows how a query may be executed; an analyze mode may execute it and report observed behavior. Use representative query parameters and data distributions, and understand the database-specific implications before running execution modes on production workloads.

See [database query plan review](../artifacts-and-templates/database-query-plan-review.md) and the Delivery Framework [deep dives](../framework/delivery-framework/06-deep-dives.md).
