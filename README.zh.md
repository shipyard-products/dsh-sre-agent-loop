[English](./README.md) | [简体中文](./README.zh.md)

# SRE Agent Loop

可选的 SRE 告警处置插件，覆盖告警分诊、基于证据的 RCA、隔离修复和人工复核。

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![Apache-2.0 AND MITNC](https://img.shields.io/badge/License-Apache--2.0%20AND%20MITNC-087554) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

## 插件展示截图

![SRE 团队角色与事件队列](./docs/screenshots/overview.png)

XWorkmate.app 内置运行时 · Cloud-Web · 隔离演示环境

## 插件特性

- 将 Alertmanager、CloudEvents、Owl 和手动告警归一化，并按指纹去重。
- 使用最小权限四 Agent 流程，从告警分诊、只读 RCA 到隔离 worktree 修复和人工复核。
- 支持 HMAC Webhook 验签及可选 Vault KV v2 取密钥；密钥保留在主机凭据库。
- 生成 Markdown 故障报告，可选联动 Workbench 与 Schedule 插件。

## 安装与启用

```sh
dsh plugin add @ai-workspace-lab/dsh-sre-agent-loop
```

在 DSH Market（`dshmarket`）搜索包名，安装到当前配置并启用。手动注册可使用包内补丁：

```yaml
- insert:
    - id: sre-agent-loop
      name: '@ai-workspace-lab/dsh-sre-agent-loop'
```

Webhook 签名密钥应存放在主机凭据库或 Vault 中，并由配置引用；不要把真实值粘贴到补丁或 Issue。

## 兼容性矩阵

| 组件 | 目标 |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | ≥22 |
| Desktop | 由本地 DSH 主机路由支持 |
| Cloud-Web | 包含 Web 客户端和 Webhook 路由；待按部署环境验证 |

## 协议与合规声明

项目原创代码拟采用 [Apache-2.0](./LICENSE) AND [LicenseRef-MITNC-1.0](./LICENSE-MITNC-1.0)。MITNC 附加条款为 source-available 许可，限制 Anthropic 及其关联方；组合协议不属于 OSI 认可的开源许可。上游和第三方声明保持不变。插件不依赖 Anthropic SDK 或模型，也不要求使用 Claude Code。示例仅使用占位符。

## 关于 XWorkmate


Powered by [XWork Technologies 官网](https://xworktech.com/)

[XWorkmate](https://xworktech.com/products/xworkmate/) 是 DeepSeek Harness 开源发行版。本可选插件面向 XWorkmate v1.2.7 和 DSH 0.4.0-rc.1，提供 SRE 故障工作流。

Desktop / Cloud-Web · Apache-2.0 + MITNC-1.0 · No-Anthropic (DSH plugin)
