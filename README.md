# dsh-remote-mcp-manager

[![Release](https://img.shields.io/github/v/release/kingcharleslzy-ai/dsh-purge?label=release)](https://github.com/kingcharleslzy-ai/dsh-purge/releases)
[![Checks](https://github.com/kingcharleslzy-ai/dsh-purge/actions/workflows/community.yml/badge.svg)](https://github.com/kingcharleslzy-ai/dsh-purge/actions/workflows/community.yml)

![下载量](https://img.shields.io/github/downloads/lwy521/dsh-remote-mcp-manager/total?logo=github)
![许可证](https://img.shields.io/badge/License-GPLv3-blue.svg)
<a href="https://github.com/ccch1mneyyy/dsh-go/stargazers"><img alt="GitHub Star 数" src="https://img.shields.io/github/stars/lwy521/dsh-remote-mcp-manager?style=flat-square&logo=github&label=Star&color=4B67B4&labelColor=2B3245"></a>


DSH 设置页里的 **MCP 管理器**面板。它不自己实现 MCP 连接，而是读写 DSH 官方的
`@deepseek-ai/dsh-mcp-manager`，所以挂载、重连、探测、生命周期全部由官方负责，插件只提供界面。

## 它做什么

设置 → **MCP 管理**：

- 列出 `mcp-manager` 的 `config.servers`（名字 / 协议 / 地址或命令）
- 新增、编辑、删除条目；**只写真正改动的那几条**
- 「测试」= `mcpManager.probe(name)`，显示连接结果与工具数
- 「重连」= `mcpManager.restart(name)`
- 令牌默认掩码为 `●●● 已配置，留空表示不修改`

保存即生效：写入 `config.servers` 后官方管理器热挂载，不需要重启引擎。

## 数据通路

| 操作 | 接口 |
|---|---|
| 读 | `ctx.remote.settings.describe()` → 命名空间 `mcp-manager` 的 `value.servers` |
| 写 | `ctx.remote.settings.mutate('mcp-manager', [{op:'set'\|'unset', path:['servers', 名称], value}], revision)` |
| 测试 | `ctx.remote.mcpManager.probe(名称)` |
| 重连 | `ctx.remote.mcpManager.restart(名称)` |

`inject = ["slots", "remote", "remote.mcpManager", "remote.settings"]`，没有别的依赖。

它**不**持有自己的存储、不建自己的 HTTP 路由、也不直接挂 MCP 客户端——唯一真源是官方的
`config.servers`。禁用或卸载本插件，MCP 连接不受影响。

## 安装

作为 profile bundle 安装（`package.json` 的 `dsh.bundle.patch` + `dsh.client.platform=web`）：

```jsonc
// profiles/<profile>/package.json
"dependencies": { "dsh-remote-mcp-manager": "file:./plugins/dsh-remote-mcp-manager" },
"dsh": { "profile": { "bundles": [ "...", "dsh-remote-mcp-manager" ] } }
```

装好后**重启 DSH**（bundle 与 client 组件在宿主启动时装配），设置左侧会出现「MCP 管理」。

## 兼容

- DSH Desktop `0.2.3`（`@deepseek-ai/dsh-mcp-manager` 0.2.3-alpha.2）
- 仅前端，无宿主逻辑；不修改 DSH 源码

## 许可

MIT
