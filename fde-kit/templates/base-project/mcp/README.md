# Optional MCP configuration

MCP can expose external tools and resources to an AI application. Enable it only when a real integration need and customer approval exist. This folder is a reviewable manifest; the kit does not start servers, connect, send data, hold credentials, or enforce these grants.

For each server record a stable ID, purpose, owner, transport, endpoint or launch command, approved tools and resources, data boundary, and limits. Use environment variable names for secret references; never store credential values. Grant tools to agents by exact server and tool ID, with read and write actions clearly distinguished. Review server provenance and changes before enabling it.
