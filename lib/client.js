window.__ModuleLoader__.load({
	id: "dsh-remote-mcp-manager",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		var React = require("react");

		// ── 面板样式：沿用旧版 dsh-remote-mcp-manager 的 settings-card 样式（原样搬过来）──
		var css = "\n.remoteMcpCard {\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-3);\n  border-radius: 12px;\n  list-style: none;\n  transition: border-color 0.16s, background 0.16s;\n  overflow: hidden;\n}\n\n.remoteMcpCard:hover {\n  border-color: var(--dsw-alias-label-dimmed);\n}\n\n.remoteMcpCardOpen {\n  background: var(--dsw-alias-bg-layer-2);\n  border-color: var(--dsw-alias-label-dimmed);\n}\n\n.remoteMcpHeader {\n  appearance: none;\n  width: 100%;\n  font: inherit;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  background: transparent;\n  border: 0;\n  border-radius: 12px;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  display: flex;\n}\n\n.remoteMcpHeader:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: -2px;\n}\n\n.remoteMcpHeadText {\n  flex-direction: column;\n  flex: 1;\n  gap: 4px;\n  min-width: 0;\n  display: flex;\n}\n\n.remoteMcpName {\n  color: var(--dsw-alias-label-primary);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.remoteMcpDescription {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.remoteMcpChevron {\n  color: var(--dsw-alias-label-tertiary);\n  flex: none;\n  transition: transform 0.16s;\n}\n\n.remoteMcpChevronOpen {\n  transform: rotate(180deg);\n}\n\n.remoteMcpBody {\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  margin: 0 16px;\n  padding: 12px 0 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.remoteMcpFooter {\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  justify-content: flex-end;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 0 4px;\n  display: flex;\n}\n\n.remoteMcpLabel {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.5;\n}\n\n.remoteMcpField {\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 0;\n  display: flex;\n}\n\n.remoteMcpField + .remoteMcpField {\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  padding-top: 10px;\n}\n\n.remoteMcpInput {\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-primary);\n  border-radius: 8px;\n  height: 34px;\n  padding: 0 12px;\n  font-size: 13px;\n  line-height: 1.5;\n  font: inherit;\n  outline: none;\n}\n\n.remoteMcpInput:focus-visible {\n  border-color: var(--dsw-alias-brand-primary);\n  outline: none;\n}\n\n.remoteMcpSelect {\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-primary);\n  border-radius: 8px;\n  height: 34px;\n  padding: 0 12px;\n  font-size: 13px;\n  line-height: 1.5;\n  font: inherit;\n  outline: none;\n  cursor: pointer;\n}\n\n.remoteMcpSelect option {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.remoteMcpSelect:focus-visible {\n  border-color: var(--dsw-alias-brand-primary);\n  outline: none;\n}\n\n.remoteMcpDropdown {\n  position: relative;\n  width: 100%;\n}\n\n.remoteMcpDropdownTrigger {\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-primary);\n  border-radius: 8px;\n  height: 34px;\n  padding: 0 12px;\n  font-size: 13px;\n  line-height: 1.5;\n  font: inherit;\n  width: 100%;\n  text-align: left;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  outline: none;\n}\n\n.remoteMcpDropdownTrigger:focus-visible {\n  border-color: var(--dsw-alias-brand-primary);\n}\n\n.remoteMcpDropdownArrow {\n  color: var(--dsw-alias-label-tertiary);\n  flex: none;\n  font-size: 10px;\n  transition: transform 0.16s;\n}\n\n.remoteMcpDropdownArrowOpen {\n  transform: rotate(180deg);\n}\n\n.remoteMcpDropdownMenu {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  margin-top: 4px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-3);\n  border-radius: 8px;\n  overflow: hidden;\n  box-shadow: 0 8px 24px rgba(0,0,0,0.15);\n  backdrop-filter: blur(12px);\n}\n\n.remoteMcpDropdownOption {\n  padding: 8px 12px;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  background: transparent;\n}\n\n.remoteMcpDropdownOption:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.remoteMcpDropdownOptionSelected {\n  color: var(--dsw-alias-state-business-primary);\n  font-weight: 600;\n}\n\n.remoteMcpSave {\n  appearance: none;\n  font: inherit;\n  cursor: pointer;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  padding: 6px 14px;\n  font-size: 13px;\n  line-height: 1.5;\n  background: var(--dsw-alias-button-info-fill);\n  color: var(--dsw-alias-label-primary-foreground);\n  font-weight: 600;\n}\n\n.remoteMcpSave:hover:not(:disabled) {\n  background: var(--dsw-alias-button-info-hover);\n}\n\n.remoteMcpSave:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n\n.remoteMcpTest {\n  appearance: none;\n  font: inherit;\n  cursor: pointer;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  padding: 5px 12px;\n  font-size: 12px;\n  line-height: 1.5;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n}\n\n.remoteMcpTest:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.remoteMcpTest:disabled {\n  opacity: 0.7;\n  cursor: default;\n}\n\n.remoteMcpDelete {\n  appearance: none;\n  font: inherit;\n  cursor: pointer;\n  border: 1px solid var(--dsw-alias-state-error-border, #fecaca);\n  border-radius: 8px;\n  padding: 5px 12px;\n  font-size: 12px;\n  line-height: 1.5;\n  background: transparent;\n  color: var(--dsw-alias-state-error, #dc2626);\n}\n\n.remoteMcpDelete:hover:not(:disabled) {\n  background: var(--dsw-alias-state-error-soft, #fef2f2);\n}\n\n.remoteMcpEmpty {\n  padding: 24px 18px;\n  text-align: center;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  border: 1px dashed var(--dsw-alias-border-l2);\n  border-radius: 8px;\n}\n\n.remoteMcpServerItem {\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  padding: 12px;\n  background: var(--dsw-alias-bg-layer-3);\n}\n\n.remoteMcpServerRow {\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  display: flex;\n}\n\n.remoteMcpServerTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.remoteMcpServerUrl {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 1.5;\n  margin-top: 2px;\n  word-break: break-all;\n}\n\n.remoteMcpActions {\n  align-items: center;\n  gap: 6px;\n  display: inline-flex;\n}\n\n.remoteMcpOverlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n  animation: remoteMcpFadeIn 0.15s ease;\n}\n\n.remoteMcpModal {\n  background: var(--dsw-alias-bg-layer-2);\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);\n  padding: 20px;\n  width: 360px;\n  max-width: calc(100vw - 40px);\n  animation: remoteMcpPopIn 0.16s ease;\n}\n\n.remoteMcpModalTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n  margin-bottom: 8px;\n}\n\n.remoteMcpModalMessage {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  line-height: 1.6;\n  margin-bottom: 18px;\n}\n\n.remoteMcpModalActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n}\n\n.remoteMcpFormError {\n  color: #e5484d;\n  font-size: 13px;\n  line-height: 1.5;\n  padding: 8px 12px;\n  border: 1px solid rgba(229, 72, 77, 0.35);\n  border-radius: 8px;\n  background: rgba(229, 72, 77, 0.08);\n}\n\n@keyframes remoteMcpFadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n@keyframes remoteMcpPopIn {\n  from { opacity: 0; transform: translateY(8px) scale(0.98); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n";
		css += " .remoteMcpWrap{display:block;max-width:100%;box-sizing:border-box} .remoteMcpCard{width:100%!important;box-sizing:border-box;container-type:inline-size} @container (max-width:430px){.remoteMcpServerRow{flex-wrap:wrap} .remoteMcpActions{width:100%;justify-content:flex-end;margin-top:6px} .remoteMcpServerUrl{white-space:normal}} @container (max-width:300px){.remoteMcpActions{justify-content:flex-start}}";
		var cssId = "dsh-remote-mcp-manager/card.css";
		// 总是替换旧的 <style>：client-hmr 热更新模块时旧标签还在，
		// 只判断“不存在才注入”会让新样式永远不生效。
		if (typeof document !== "undefined") {
			var stale = document.querySelector('style[data-plugin-css="' + cssId + '"]');
			if (stale && stale.parentNode) stale.parentNode.removeChild(stale);
			var tag = document.createElement("style");
			tag.dataset.pluginCss = cssId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}

		// ── 数据适配：旧面板的「服务器数组」 <-> 官方 mcp-manager 的 servers 映射 ──
		function tokenOf(entry) {
			if (!entry || entry.transport !== "streamable-http") return "";
			var headers = entry.headers || {};
			var found = "";
			Object.keys(headers).forEach(function (k) {
				if (String(k).toLowerCase() === "authorization" && !found) found = String(headers[k] || "");
			});
			return found.replace(/^Bearer\s+/i, "");
		}

		function toClientShape(name, entry) {
			entry = entry || {};
			var http = entry.transport !== "stdio";
			return {
				serverName: name,
				transport: http ? "streamable-http" : "stdio",
				url: http ? (entry.url || "") : "",
				path: "",
				token: http ? tokenOf(entry) : "",
				command: http ? "" : (entry.command || ""),
				args: http ? [] : (Array.isArray(entry.args) ? entry.args.slice() : []),
				env: http ? {} : (entry.env || {}),
				cwd: http ? "" : (entry.cwd || ""),
				toolCallTimeoutMs: entry.toolCallTimeoutMs ? String(entry.toolCallTimeoutMs) : ""
			};
		}

		// 只比较我们管理的字段，用来判断「这条有没有真的改过」
		function entrySignature(e) {
			return JSON.stringify([
				e.transport,
				e.url || "",
				e.command || "",
				e.args || [],
				e.env || {},
				e.cwd || "",
				(e.headers && e.headers.Authorization) || "",
				e.toolCallTimeoutMs || null,
				e.enabled !== false
			]);
		}

		function entryOfClient(s, prev) {
			var e = {
				transport: s.transport === "stdio" ? "stdio" : "streamable-http",
				enabled: prev ? prev.enabled !== false : true
			};
			if (e.transport === "stdio") {
				e.command = s.command || "";
				e.args = Array.isArray(s.args) ? s.args : [];
				e.env = (s.env && typeof s.env === "object") ? s.env : {};
				e.cwd = s.cwd || "";
			} else {
				e.url = String(s.url || "") + String(s.path || "");
				var headers = (prev && prev.headers) ? Object.assign({}, prev.headers) : {};
				var tok = String(s.token || "").trim();
				if (tok) headers.Authorization = /^Bearer\s/i.test(tok) ? tok : "Bearer " + tok;
				e.headers = headers;
			}
			if (s.toolCallTimeoutMs) e.toolCallTimeoutMs = Number(s.toolCallTimeoutMs) || undefined;
			if (prev) {
				["oauth", "reconnect", "closeTimeoutMs", "startupTimeoutMs", "toolLoading"].forEach(function (k) {
					if (prev[k] !== undefined) e[k] = prev[k];
				});
			}
			return e;
		}

function truncateUrl(full) {
			if (full.length <= 40) return full;
			try { var u = new URL(full); return u.protocol + "//" + u.hostname; } catch (e) { return full; }
		}

		// ── 控制器（读写官方 mcp-manager 的 config.servers）──
		// 最小快照 store（不依赖 @deepseek-ai/dsh-client-store，避免客户端 require 解析失败）
		function createSnapshotStore(init) {
			var snap = init;
			var subs = [];
			return {
				getSnapshot: function () { return snap; },
				set: function (next) {
					snap = next;
					for (var i = 0; i < subs.length; i++) { try { subs[i](); } catch (e) {} }
				},
				subscribe: function (fn) {
					subs.push(fn);
					return function () {
						var at = subs.indexOf(fn);
						if (at >= 0) subs.splice(at, 1);
					};
				}
			};
		}

		// 控制器：直接用 settings 远程服务读/写 mcp-manager 的 config.servers。
		// 不走 configForms —— mcp-manager 的 servers 是 volatile 字段，某些情况下
		// 它的命名空间并不出现在 settings 文档里，configForms 会一直 unavailable。
		function McpCardController(ctx) {
			this.ctx = ctx;
			this.store = createSnapshotStore({
				status: "loading",
				writable: false,
				revision: undefined,
				servers: {},
				error: null
			});
			this.disposed = false;
		}

		McpCardController.prototype.getState = function () { return this.store.getSnapshot(); };

		McpCardController.prototype.subscribe = function (fn) { return this.store.subscribe(fn); };

		McpCardController.prototype.refresh = function () {
			var self = this;
			if (this.disposed) return Promise.resolve();
			return Promise.resolve(this.ctx.remote.settings.describe()).then(function (res) {
				if (self.disposed) return;
				var prev = self.store.getSnapshot();
				if (!res || !res.ok) {
					self.store.set(Object.assign({}, prev, { status: "unavailable" }));
					return;
				}
				var namespaces = (res.value && res.value.namespaces) || [];
				var ns = null;
				for (var i = 0; i < namespaces.length; i++) {
					if (namespaces[i] && namespaces[i].ns === "mcp-manager") { ns = namespaces[i]; break; }
				}
				if (!ns) { self.store.set(Object.assign({}, prev, { status: "unavailable", servers: {}, revision: undefined })); return; }
				var value = ns.value || {};
				var servers = (value.servers && typeof value.servers === "object" && !Array.isArray(value.servers)) ? value.servers : {};
				self.store.set(Object.assign({}, prev, {
					status: "ready",
					writable: ns.writable !== false,
					revision: ns.revision,
					servers: servers,
					error: null
				}));
			}, function () {
				var prev = self.store.getSnapshot();
				self.store.set(Object.assign({}, prev, { status: "unavailable" }));
			});
		};

		McpCardController.prototype.mutate = function (ops) {
			var self = this;
			var revision = this.store.getSnapshot().revision;
			return Promise.resolve(this.ctx.remote.settings.mutate("mcp-manager", ops, revision)).then(function (res) {
				if (res && res.ok) { return self.refresh().then(function () { return { ok: true }; }); }
				var code = res && res.error ? String(res.error.code || "") : "";
				var msg = res && res.error ? String(res.error.message || res.error) : "";
				return { ok: false, conflict: /conflict/i.test(code) || /conflict/i.test(msg), message: msg };
			}, function (err) {
				return { ok: false, message: err && err.message ? err.message : String(err) };
			});
		};

		// 探测与重连直接透传远程结果，界面自己维护 "测试中/结果" 状态
		McpCardController.prototype.probe = function (name) {
			return Promise.resolve(this.ctx.remote.mcpManager.probe(name)).then(function (res) {
				return res || { ok: false };
			}, function (err) {
				return { ok: false, error: { message: err && err.message ? err.message : String(err) } };
			});
		};

		McpCardController.prototype.restart = function (name) {
			return Promise.resolve(this.ctx.remote.mcpManager.restart(name)).then(function (res) {
				return res || { ok: false };
			}, function (err) {
				return { ok: false, error: { message: err && err.message ? err.message : String(err) } };
			});
		};

		McpCardController.prototype.start = function () {
			this.refresh();
		};

		McpCardController.prototype.dispose = function () { this.disposed = true; };

		// ── 旧面板组件（原样搬入）──
		function Chevron(props) {
			return React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: props.className },
				React.createElement("path", { d: "M11.8486 5.5L11.4238 5.92383L8.69727 8.65137C8.44157 8.90706 8.21562 9.13382 8.01172 9.29785C7.79912 9.46883 7.55595 9.61756 7.25 9.66602C7.08435 9.69222 6.91565 9.69222 6.75 9.66602C6.44405 9.61756 6.20088 9.46883 5.98828 9.29785C5.78438 9.13382 5.55843 8.90706 5.30273 8.65137L2.57617 5.92383L2.15137 5.5L3 4.65137L3.42383 5.07617L6.15137 7.80273C6.42595 8.07732 6.59876 8.24849 6.74023 8.3623C6.87291 8.46904 6.92272 8.47813 6.9375 8.48047C6.97895 8.48703 7.02105 8.48703 7.0625 8.48047C7.07728 8.47813 7.12709 8.46904 7.25977 8.3623C7.40124 8.24849 7.57405 8.07732 7.84863 7.80273L10.5762 5.07617L11 4.65137L11.8486 5.5Z", fill: "currentColor" })
			);
		}

		// ── custom dropdown ──
		function Select(props) {
			var _a = React.useState(false), open = _a[0], setOpen = _a[1];
			var ref = React.useRef(null);
			React.useEffect(function () {
				if (!open) return;
				function handler(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
				document.addEventListener("mousedown", handler);
				return function () { document.removeEventListener("mousedown", handler); };
			}, [open]);
			var selected = null;
			for (var i = 0; i < props.options.length; i++) {
				if (props.options[i].value === props.value) { selected = props.options[i]; break; }
			}
			return React.createElement("div", { className: "remoteMcpDropdown", ref: ref },
				React.createElement("button", { className: "remoteMcpDropdownTrigger", type: "button", onClick: function () { setOpen(!open); } },
					React.createElement("span", null, selected ? selected.label : ""),
					React.createElement("span", { className: "remoteMcpDropdownArrow" + (open ? " remoteMcpDropdownArrowOpen" : "") }, "▼")
				),
				open && React.createElement("div", { className: "remoteMcpDropdownMenu" },
					props.options.map(function (opt) {
						return React.createElement("div", {
							key: opt.value,
							className: "remoteMcpDropdownOption" + (opt.value === props.value ? " remoteMcpDropdownOptionSelected" : ""),
							onClick: function () { props.onChange(opt.value); setOpen(false); }
						}, opt.label);
					})
				)
			);
		}

		// ── reusable card wrapper ──
		function Card(props) {
			var _a = React.useState(false), open = _a[0], setOpen = _a[1];
			return React.createElement("div", { id: props.id, className: "remoteMcpCard" + (open ? " remoteMcpCardOpen" : "") },
				React.createElement("button", { className: "remoteMcpHeader", onClick: function () { setOpen(!open); } },
					React.createElement("div", { className: "remoteMcpHeadText" },
						React.createElement("div", { className: "remoteMcpName" }, props.title),
						React.createElement("div", { className: "remoteMcpDescription" }, props.description)
					),
					React.createElement(Chevron, { className: "remoteMcpChevron" + (open ? " remoteMcpChevronOpen" : "") })
				),
				open && React.createElement("div", { className: "remoteMcpBody" }, props.children)
			);
		}

		// ── custom confirm modal ──
		function ConfirmModal(props) {
			if (!props.open) return null;
			return React.createElement("div", { className: "remoteMcpOverlay", onClick: function (e) { if (e.target === e.currentTarget) props.onCancel(); } },
				React.createElement("div", { className: "remoteMcpModal", role: "dialog", "aria-modal": "true" },
					React.createElement("div", { className: "remoteMcpModalTitle" }, props.title || "确认"),
					React.createElement("div", { className: "remoteMcpModalMessage" }, props.message),
					props.error ? React.createElement("div", { className: "remoteMcpFormError", style: { marginBottom: 12 } }, props.error) : null,
					React.createElement("div", { className: "remoteMcpModalActions" },
						React.createElement("button", { className: "remoteMcpTest", onClick: props.onCancel }, props.cancelText || "取消"),
						React.createElement("button", { className: "remoteMcpSave", onClick: props.onConfirm, disabled: props.saveDisabled }, props.confirmText || "确定")
					)
				)
			);
		}

		function SettingsCard(props) {
			var controller = props.controller;

			// 设置页的内容容器是 flex 收缩的，只给 width:100% 会被压成内容宽度。
			// 这里量出最近一个够宽的祖先，按像素给卡片定宽，既不外溢也不塌缩。
			var root = React.useRef(null);
			var size = React.useState(null);
			var setSize = size[1];
			React.useEffect(function () {
				var el = root.current;
				if (!el) return;
				function measure() {
					var width = 0;
					var node = el.parentElement;
					// 优先直接父容器：它就是 slot 分配给我们的一块，量它不会越过对话框边界
					while (node) {
						var w = node.clientWidth;
						if (w > 0) { width = w; break; }
						node = node.parentElement;
					}
					if (width > 0) setSize(Math.max(220, Math.min(width - 2, 720)));
				}
				measure();
				if (typeof ResizeObserver === "undefined") return;
				var ro = new ResizeObserver(measure);
				var obs = el.parentElement;
				while (obs && obs.clientWidth <= 0) obs = obs.parentElement;
				if (obs) ro.observe(obs);
				return function () { ro.disconnect(); };
			}, []);

			function loadServers(cb) {
				function emit() {
					var st = controller.getState();
					if (!st || st.status !== "ready") return false;
					var src = st.servers || {};
					cb(Object.keys(src).sort().map(function (n) { return toClientShape(n, src[n]); }));
					return true;
				}
				if (emit()) return null;
				// 挂载时设置可能还在 loading：订阅 + 轮询兜底，就绪后补发
				var stopped = false;
				var timer = null;
				function stop() {
					if (stopped) return;
					stopped = true;
					if (off) off();
					if (timer) clearInterval(timer);
					timer = null;
				}
				var off = controller.subscribe(function () { if (!stopped && emit()) stop(); });
				var tries = 0;
				timer = setInterval(function () {
					tries++;
					if (stopped) { clearInterval(timer); return; }
					if (emit()) { stop(); return; }
					if (tries > 40) { stop(); cb([]); }
				}, 250);
				return stop;
			}

			function saveServers(list, onError, onSuccess) {
				var st = controller.getState();
				var current = (st && st.servers) || {};
				var keep = {};
				var ops = [];
				list.forEach(function (s) {
					keep[s.serverName] = true;
					var prev = current[s.serverName];
					var next = entryOfClient(s, prev);
					// 只写真正变化的条目：新增、或签名不同
					if (!prev || entrySignature(next) !== entrySignature(prev)) {
						ops.push({ op: "set", path: ["servers", s.serverName], value: next });
					}
				});
				Object.keys(current).forEach(function (n) {
					if (!keep[n]) ops.push({ op: "unset", path: ["servers", n] });
				});
				if (!ops.length) { if (onSuccess) onSuccess(); return; }
				controller.mutate(ops).then(function (r) {
					if (r && r.ok) { if (onSuccess) onSuccess(); return; }
					if (onError) onError(r && r.conflict ? "配置已被别处改动，已刷新，请重试" : ("保存失败：" + ((r && r.message) || "")));
				});
			}

			async function testConnection(server) {
				var res = await controller.probe(server.serverName);
				if (res && res.ok) {
					var v = res.value || {};
					var n = Array.isArray(v.toolNames) ? v.toolNames.length
						: (Array.isArray(v.tools) ? v.tools.length
						: (typeof v.tools === "number" ? v.tools : 0));
					return new Array(n);
				}
				throw new Error((res && res.error && (res.error.message || res.error)) || "连接失败");
			}


			var _a = React.useState([]), servers = _a[0], setServers = _a[1];
			var _b = React.useState(false), loaded = _b[0], setLoaded = _b[1];
			var _c = React.useState({ serverName: "", transport: "streamable-http", url: "", token: "", path: "", command: "", args: "", env: "", cwd: "", toolCallTimeoutMs: "" }), form = _c[0], setForm = _c[1];
			var _d = React.useState({}), testing = _d[0], setTesting = _d[1];
			var _e = React.useState({}), results = _e[0], setResults = _e[1];
			var _f = React.useState(null), editing = _f[0], setEditing = _f[1];
			var _g = React.useState("list"), mode = _g[0], setMode = _g[1];
			var _h = React.useState(false), confirmOpen = _h[0], setConfirmOpen = _h[1];
			var _i = React.useState(""), formError = _i[0], setFormError = _i[1];
			var formInitial = React.useRef(null);
			var firstSave = React.useRef(true);
			var _j = React.useState(""), saveError = _j[0], setSaveError = _j[1];
			var _k = React.useState(false), tokenSet = _k[0], setTokenSet = _k[1];

			React.useEffect(function () {
				var stop = loadServers(function (l) { if (l == null) return; setServers(l); setLoaded(true); });
				return function () { if (typeof stop === "function") stop(); };
			}, []);
			React.useEffect(function () {
				if (!loaded) return;
				if (firstSave.current) { firstSave.current = false; return; }
				saveServers(servers, setSaveError, function () { setSaveError(""); });
			}, [servers, loaded]);

			function setFormField(field, value) {
				setForm(Object.assign({}, form, (function (o) { o[field] = value; return o; })({})));
			}

			function buildServerFromForm() {
				var e = { serverName: form.serverName, transport: form.transport };
				if (form.transport === "stdio") {
					e.command = form.command;
					e.args = form.args ? form.args.split(/\n|<br\s*\/?>/i).map(function (l) { return l.trim(); }).filter(function (l) { return l.length > 0; }) : [];
					e.env = {};
					if (form.env) {
						form.env.split("\n").forEach(function (l) {
							var idx = l.indexOf("=");
							if (idx > 0) e.env[l.slice(0, idx).trim()] = l.slice(idx + 1).trim();
						});
					}
					e.cwd = form.cwd || "";
					e.toolCallTimeoutMs = parseInt(form.toolCallTimeoutMs, 10) || undefined;
					e.failOnStartupError = form.failOnStartupError;
				} else {
					e.url = form.url;
					e.path = form.path || "";
					e.token = form.token || "";
					e.toolCallTimeoutMs = Math.max(0, parseInt(form.toolCallTimeoutMs, 10)) || 60000;
				}
				return e;
			}

			// 返回 null=成功,字符串=错误信息
			function saveServer() {
				if (!form.serverName) return "请填写 Server 名称";
				if (form.transport === "streamable-http" && !form.url) return "请填写 URL";
				if (form.transport === "stdio" && !form.command) return "请填写命令";
				if (!/^[a-zA-Z0-9_-]{1,32}$/.test(form.serverName)) return "Server 名称只允许字母、数字、下划线(_)、连字符(-)，长度 1–32";
				// 重名校验:新建时全部比对;编辑时排除自身(保留原名允许)
				if (servers.some(function (s) { return s.serverName === form.serverName && s.serverName !== editing; })) {
					return "Server 名称已存在";
				}
				var e = buildServerFromForm();
				if (editing) {
					setServers(servers.map(function (s) { return s.serverName === editing ? e : s; }));
					setResults(function (p) { var n = Object.assign({}, p); delete n[editing]; return n; });
				} else {
					setServers([].concat(servers, [e]));
				}
				resetForm();
				return null;
			}

			function startEdit(server) {
				var f = { serverName: server.serverName, transport: server.transport || "streamable-http", url: server.url || "", token: "", path: server.path || "", command: server.command || "", args: Array.isArray(server.args) ? server.args.join("\n") : "", env: "", cwd: server.cwd || "", toolCallTimeoutMs: String(server.toolCallTimeoutMs || ""), failOnStartupError: server.failOnStartupError };
				if (server.env && typeof server.env === "object") {
					var lines = [];
					for (var k in server.env) { if (server.env.hasOwnProperty(k)) lines.push(k + "=" + server.env[k]); }
					f.env = lines.join("\n");
				}
				setForm(f);
				formInitial.current = Object.assign({}, f);
				setTokenSet(!!server.token);
				setEditing(server.serverName);
				setFormError("");
				setMode("form");
			}

			function removeServer(name) {
				setServers(servers.filter(function (s) { return s.serverName !== name; }));
				setResults(function (p) { var n = Object.assign({}, p); delete n[name]; return n; });
			}

			function resetForm() {
				setTokenSet(false);
				setForm({ serverName: "", transport: "streamable-http", url: "", token: "", path: "", command: "", args: "", env: "", cwd: "", toolCallTimeoutMs: "" });
				formInitial.current = null;
				setFormError("");
				setEditing(null);
				setMode("list");
			}

			function showNewForm() {
				setTokenSet(false);
				setForm({ serverName: "", transport: "streamable-http", url: "", token: "", path: "", command: "", args: "", env: "", cwd: "", toolCallTimeoutMs: "" });
				formInitial.current = { serverName: "", transport: "streamable-http", url: "", token: "", path: "", command: "", args: "", env: "", cwd: "", toolCallTimeoutMs: "" };
				setFormError("");
				setEditing(null);
				setMode("form");
			}

			function formIsModified() {
				if (!formInitial.current) return false;
				return form.serverName !== formInitial.current.serverName
					|| form.transport !== formInitial.current.transport
					|| form.url !== formInitial.current.url
					|| form.token !== formInitial.current.token
					|| form.path !== formInitial.current.path
					|| form.command !== formInitial.current.command
					|| form.args !== formInitial.current.args
					|| form.env !== formInitial.current.env
					|| form.cwd !== formInitial.current.cwd
					|| form.toolCallTimeoutMs !== formInitial.current.toolCallTimeoutMs;
			}

			function backToList() {
				if (formIsModified()) {
					setConfirmOpen(true);
				} else {
					resetForm();
				}
			}

			async function doTest(server) {
				if (server.transport === "stdio") return;
				setTesting(function (p) { var n = Object.assign({}, p); n[server.serverName] = true; return n; });
				setResults(function (p) { var n = Object.assign({}, p); delete n[server.serverName]; return n; });
				try {
					var tools = await testConnection(server);
					setResults(function (p) { var n = Object.assign({}, p); n[server.serverName] = { ok: true, tools: tools }; return n; });
				} catch (err) {
					setResults(function (p) { var n = Object.assign({}, p); n[server.serverName] = { ok: false, error: err.message || String(err) }; return n; });
				} finally {
					setTesting(function (p) { var n = Object.assign({}, p); delete n[server.serverName]; return n; });
				}
			}

			// ── card 1: server list ──
			var listBody = servers.length === 0
				? React.createElement("div", { className: "remoteMcpEmpty" }, "暂无配置，点击「新建配置」添加")
				: servers.map(function (s) {
					var r = results[s.serverName], isT = !!testing[s.serverName];
					var isHttp = s.transport !== "stdio";
					var subtitle = isHttp ? truncateUrl(s.url + (s.path || "")) : (s.command + " " + (Array.isArray(s.args) && s.args.length > 0 ? s.args[0] : ""));
					return React.createElement("div", { className: "remoteMcpServerItem", key: s.serverName },
						React.createElement("div", { className: "remoteMcpServerRow" },
							React.createElement("div", { style: { minWidth: 0, flex: 1 } },
								React.createElement("div", { className: "remoteMcpServerTitle" },
									React.createElement(React.Fragment, null,
										s.serverName,
										"  ",
										React.createElement("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", fontWeight: 400 } }, isHttp ? "HTTP" : "本地")
									)
								),
								React.createElement("div", { className: "remoteMcpServerUrl" }, subtitle)
							),
							React.createElement("div", { className: "remoteMcpActions" },
								isHttp ? React.createElement("button", { className: "remoteMcpTest", onClick: function () { doTest(s); }, disabled: isT }, isT ? "测试中..." : "测试") : null,
								React.createElement("button", { className: "remoteMcpTest", onClick: function () { startEdit(s); } }, "编辑"),
								React.createElement("button", { className: "remoteMcpDelete", onClick: function () { removeServer(s.serverName); } }, "删除")
							)
						),
						r && isHttp && React.createElement("div", { className: "remoteMcpServerUrl", style: { marginTop: 4 } },
							r.ok ? "✅ 连接成功，工具数：" + (r.tools && r.tools.length || 0) : "❌ 连接失败：" + r.error
						)
					);
				});

			// ── card 2: form ──
			var isHttpForm = form.transport !== "stdio";
			var formBody = React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } },
				React.createElement("div", { className: "remoteMcpField" },
					React.createElement("div", { className: "remoteMcpLabel" }, "Server 名称"),
					React.createElement("input", { placeholder: "禁止使用中文名称填写", value: form.serverName, onChange: function (e) { setFormField("serverName", e.target.value); }, className: "remoteMcpInput" })
				),
				React.createElement("div", { className: "remoteMcpField" },
					React.createElement("div", { className: "remoteMcpLabel" }, "传输类型"),
					React.createElement(Select, { value: form.transport, onChange: function (v) { setFormField("transport", v); }, options: [{ value: "streamable-http", label: "HTTP 远程" }, { value: "stdio", label: "本地进程" }] })
				),
				isHttpForm ? React.createElement(React.Fragment, null,
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "URL"),
						React.createElement("input", { placeholder: "http://example.com:8080/mcp", value: form.url, onChange: function (e) { setFormField("url", e.target.value); }, className: "remoteMcpInput" })
					),
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "API Key / Token"),
						React.createElement("input", {
							placeholder: tokenSet ? "●●● 已配置，留空表示不修改" : "可选",
							type: tokenSet ? "password" : "text",
							value: form.token,
							onChange: function (e) { setFormField("token", e.target.value); },
							className: "remoteMcpInput"
						})
					),
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "Path（可选）"),
						React.createElement("input", { placeholder: "可选", value: form.path, onChange: function (e) { setFormField("path", e.target.value); }, className: "remoteMcpInput" })
					),
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "超时（毫秒，默认 60000）"),
						React.createElement("input", { placeholder: "60000", value: form.toolCallTimeoutMs, onChange: function (e) { setFormField("toolCallTimeoutMs", e.target.value); }, className: "remoteMcpInput" })
					)
				) : React.createElement(React.Fragment, null,
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "命令"),
						React.createElement("input", { placeholder: "node.exe / python / npx", value: form.command, onChange: function (e) { setFormField("command", e.target.value); }, className: "remoteMcpInput" })
					),
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "参数（每行一个）"),
						React.createElement("textarea", { placeholder: "每行一个参数", value: form.args, onChange: function (e) { setFormField("args", e.target.value); }, className: "remoteMcpInput", style: { height: 60, padding: "6px 10px", resize: "vertical" } })
					),
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "环境变量（可选，每行 KEY=VALUE）"),
						React.createElement("textarea", { placeholder: "KEY=VALUE", value: form.env, onChange: function (e) { setFormField("env", e.target.value); }, className: "remoteMcpInput", style: { height: 50, padding: "6px 10px", resize: "vertical" } })
					),
					React.createElement("div", { className: "remoteMcpField" },
						React.createElement("div", { className: "remoteMcpLabel" }, "工作目录（可选）"),
						React.createElement("input", { placeholder: "可选", value: form.cwd, onChange: function (e) { setFormField("cwd", e.target.value); }, className: "remoteMcpInput" })
					)
				),
				formError ? React.createElement("div", { className: "remoteMcpFormError" }, formError) : null,
				React.createElement("div", { className: "remoteMcpFooter" },
					React.createElement("button", { className: "remoteMcpTest", onClick: backToList }, "返回"),
					React.createElement("button", { className: "remoteMcpSave", onClick: function () { var err = saveServer(); if (err) setFormError(err); }, disabled: (form.transport === "streamable-http" && !form.url) || (form.transport === "stdio" && !form.command) || !form.serverName }, editing ? "保存修改" : "保存配置")
				)
			);

			return React.createElement("div", { className: "remoteMcpWrap", ref: root, style: size[0] ? { width: size[0] + "px" } : undefined },
				saveError ? React.createElement("div", { className: "remoteMcpFormError", style: { marginBottom: 8 } }, saveError) : null,
				React.createElement(Card, { title: mode === "form" ? (editing ? "编辑配置" : "新建配置") : "管理配置", description: mode === "form" ? (editing ? "修改已添加的 MCP Server" : "添加新的 MCP Server 到 DSH") : "查看和管理已添加的 MCP Server" },
					mode === "list"
						? React.createElement(React.Fragment, null,
							listBody,
							React.createElement("div", { className: "remoteMcpFooter" },
								React.createElement("button", { className: "remoteMcpSave", onClick: showNewForm }, "新建配置")
							)
						)
						: React.createElement(React.Fragment, null,
							formBody
						)
				),
				React.createElement(ConfirmModal, {
					open: confirmOpen,
					title: "提示",
					message: "表单有未保存的内容，是否保存？",
					cancelText: "不保存",
					confirmText: "保存",
					error: formError,
					saveDisabled: (form.transport === "streamable-http" && !form.url) || (form.transport === "stdio" && !form.command) || !form.serverName,
					onCancel: function () { setConfirmOpen(false); resetForm(); },
					onConfirm: function () { var err = saveServer(); if (err === null) setConfirmOpen(false); else { setConfirmOpen(false); setFormError(err); } }
				})
			);
		}


		// slot 注册的组件必须是稳定引用：每次 render 新建函数会让 React 认为类型变了，
		// 整棵子树重挂，卡片折叠状态随之丢失。
		function SettingsSection(props) {
			return React.createElement(SettingsCard, { controller: props && props.controller });
		}

		// ── 挂载：设置 → MCP 服务器（和旧面板同一个插槽）──
		var inject = ["slots", "remote", "remote.mcpManager", "remote.settings"];

		function apply(ctx) {
			var controller = new McpCardController(ctx);
			controller.start();
			ctx.effect(function () { return function () { controller.dispose(); }; }, "mcp-card: form subscription");
			ctx.effect(function () {
				return ctx.slots.inject("settings.section", function () {
					return ctx.slots.register({
						name: "settings.section",
						id: "mcp-servers",
						order: 35,
						label: function () { return "MCP 管理"; },
						inject: function () { return { controller: controller }; }
					}, SettingsSection);
				});
			}, "mcp-card: settings section");
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	},
	meta: () => ({ stylesheets: {} })
});
