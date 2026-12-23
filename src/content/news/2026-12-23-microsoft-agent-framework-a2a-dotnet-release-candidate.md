---
title: "Microsoft Agent Framework's A2A agent for .NET reaches release candidate"
date: 2026-12-23
summary: "The Microsoft.Agents.AI.A2A package is now a release candidate, with gRPC support, a simpler setup and a breaking change: callers must now list the hosts they allow."
tags: [a2a, dotnet, microsoft, release, grpc, security]
sources:
  - title: "A2A Agent for .NET Reaches Release Candidate"
    url: https://devblogs.microsoft.com/agent-framework/a2a-agent-for-net-reaches-release-candidate
    publisher: Microsoft Agent Framework blog
    date: 2026-12-08
---
Microsoft announced on 2026-12-08 that the A2A Agent in Microsoft Agent Framework for .NET, the `Microsoft.Agents.AI.A2A` package, is now a release candidate. According to the post, the API is feature-complete, and only targeted fixes such as security fixes are planned before general availability.

The release candidate covers the client side only. The hosting packages, `Microsoft.Agents.AI.Hosting.A2A` and `Microsoft.Agents.AI.Hosting.A2A.AspNetCore`, stay in preview.

```bash
dotnet add package Microsoft.Agents.AI.A2A --prerelease
```

## What the package does

A remote A2A agent is used like any local `AIAgent`, with the same `RunAsync` and `RunStreamingAsync` methods. The package can:

- Fetch an Agent Card from `/.well-known/agent-card.json` through `A2ACardResolver`, or build an agent from a card you got from a registry or from an `A2AClient`.
- Expose a remote agent as a tool for a main agent with `AsAIFunction()`, or expose each skill in the card as its own tool.
- Keep multi-turn conversation and task state in a session that can be serialized and restored.
- Return immediately for long-running work with `AllowBackgroundResponses`, and hand back a continuation token for polling.

## Changes since the preview

- **gRPC binding.** Agents can connect over gRPC through the optional `A2A.Grpc` package, chosen with `PreferredBindings`.
- **Simpler creation.** `Id`, `Name` and `Description` move into one optional `A2AAgentOptions` parameter, and unset values fall back to the Agent Card.
- **Concrete return types.** Extension methods return `A2AAgent`, so no cast is needed.
- **Task status messages** attached to status updates now appear in the agent response.

## Breaking change: allowed hosts

The agent is secure by default. It connects only over `https` and only to hosts in an `allowedHosts` list. `GetAIAgentAsync` and `AsAIAgent` now require `allowedHosts`, and agents served over plain `http` need the `AllowAgentCardHostsInsecureHttp` option. Code written against the preview that does not pass a host list will need updating.

## What to check

Because the client now refuses cards from hosts you did not list, make sure the URLs in your Agent Card point where you expect and use `https`. You can check a card in the [validator](/validator/), and the [card resolver guide](/guides/a2a-card-resolver/) and [security guide](/guides/a2a-security/) cover how clients fetch and trust cards. For the gRPC option, see the [protocol bindings guide](/guides/a2a-protocol-bindings/).
