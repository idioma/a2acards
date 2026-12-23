---
title: "A2A Python SDK 1.4 adds OpenTelemetry plugin and required-extension checks"
date: 2026-12-23
summary: "a2a-python v1.4.0 and v1.4.1 add an OpenTelemetry plugin, plugin hooks and checks for required extensions, plus a long list of client, server and v0.3 compatibility fixes."
tags: [a2a, sdk, python, release, opentelemetry, extensions]
sources:
  - title: "a2aproject/a2a-python releases"
    url: https://github.com/a2aproject/a2a-python/releases
    publisher: GitHub
    date: 2026-12-08
---
The official Python SDK for the Agent2Agent (A2A) protocol shipped two releases in the past month: **v1.4.0** on 2026-11-30 and **v1.4.1** on 2026-12-08. Neither release lists breaking changes.

## What changed in v1.4.0

The feature list is short but useful for people running agents in production:

- **OpenTelemetry plugin.** The SDK now ships a plugin for OpenTelemetry, so A2A calls can show up in the tracing you already use.
- **Plugin wrap-call hooks** for both the client and the server, which let a plugin run code around each call.
- **Selected-interface support in the client.**
- **Opt-in rejection of requests that are missing a required extension.** A server can now refuse a request that does not declare an extension the agent marks as required.

The release also lists a long set of bug fixes. They cover SSE UTF-8 decoding, error mapping for JSON-RPC and gRPC responses, REST error content types, agent card parsing, transport selection, cancellation handling and `ListTasks` serialization on the server, plus compatibility fixes for the v0.3 JSON-RPC, REST and gRPC paths.

## What changed in v1.4.1

The patch release has one feature: **required extensions are now checked on every server method**, not only some of them. Its fixes include:

- Client: send-message defaults kept per request, SSE media-type matching, and parsing of OAuth flows in v0.3 Agent Cards.
- Server: tenant handling, a separate Agent Card copy per request, and cleanup when startup is cancelled.
- Smaller fixes to the database CLI and plugins.

## Why it matters

If your agent relies on required extensions, the 1.4 line adds server-side checks for them: opt-in rejection of requests that miss one in v1.4.0, and checks on every server method in v1.4.1. The OpenTelemetry plugin is the other headline for operators who need traces across agent hops.

Before you upgrade, it is worth checking that your card still parses cleanly in the [validator](/validator/), especially if you still serve v0.3-style cards; see the [v0.3 to v1 migration guide](/guides/a2a-v0-3-to-v1/) and the [Agent Card guide](/guides/a2a-agent-card/) for what each field means.
