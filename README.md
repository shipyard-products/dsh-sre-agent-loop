[English](./README.md) | [简体中文](./README.zh.md)

# SRE Agent Loop

An optional SRE incident workflow plugin for alert triage, evidence-based RCA, isolated repair, and human review.

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![Apache-2.0 AND MITNC](https://img.shields.io/badge/License-Apache--2.0%20AND%20MITNC-087554) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

## Showcase

NEED_SCREENSHOT: the previous screenshot was removed because it contained a production hostname and incident details. Add 1–3 redacted synthetic-data screenshots under `docs/screenshots/` before Market listing.

## Features

- Normalizes Alertmanager, CloudEvents, Owl, and manual alerts with fingerprint deduplication.
- Coordinates a least-privilege four-agent incident flow from triage and read-only RCA through isolated worktree repair and human review.
- Supports HMAC-verified webhook intake and optional Vault KV v2 secret lookup; secrets stay in the host credential store.
- Writes Markdown incident reports and can optionally connect to Workbench and Schedule plugins.

## Installation

```sh
dsh plugin add @ai-workspace-lab/dsh-sre-agent-loop
```

In DSH Market (`dshmarket`), search for the package, install it in the active profile, and enable it. For manual registration, use the bundled patch:

```yaml
- insert:
    - id: sre-agent-loop
      name: '@ai-workspace-lab/dsh-sre-agent-loop'
```

Webhook signing keys should be stored in the host credential store or Vault and referenced by configuration; never paste real values in a patch or issue.

## Compatibility

| Component | Target |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | ≥22 |
| Desktop | Supported with local DSH host routes |
| Cloud-Web | Web client and webhook routes are included; deployment-specific validation is pending |

## License & Compliance

Original project code is proposed under [Apache-2.0](./LICENSE) AND [LicenseRef-MITNC-1.0](./LICENSE-MITNC-1.0). The MITNC addendum is source-available and restricts Anthropic and its affiliates; this combined license is not OSI-approved open source. Upstream and third-party notices remain intact. The plugin has no Anthropic SDK or model dependency and does not require Claude Code. Examples use placeholders only.

## About XWorkmate

[XWorkmate](https://xworktech.com/products/xworkmate/) is an open-source DeepSeek Harness distribution. This optional plugin targets XWorkmate v1.2.7 and DSH 0.4.0-rc.1 for SRE incident workflows.

Desktop / Cloud-Web · Apache-2.0 + MITNC-1.0 · No-Anthropic (DSH plugin)
