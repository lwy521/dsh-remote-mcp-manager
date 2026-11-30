/**
 * dsh-remote-mcp-manager — host 侧。
 *
 * 面板完全在前端（lib/client.js），数据全部走官方 @deepseek-ai/dsh-mcp-manager
 * 与 settings 远程服务，因此宿主不需要任何逻辑；存在 apply 只是为了让插件在
 * 插件列表里可见、可启用/禁用。
 */

export const name = 'dsh-remote-mcp-manager'

export const inject = []

export function apply() {
  // 无 host 行为
}
