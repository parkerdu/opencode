# DeepSeek Harness 工程师准备计划

本文把 DeepSeek Agent Harness 研发/工程方向 JD 拆成可学习、可实战、可贡献的 OpenCode 研读计划。目标不是泛泛准备面试，而是在 OpenCode 这个真实 agent harness 项目里补齐 JD 要求的知识，并通过 issue 修复形成可展示的开源贡献。

当前进度：

- 已完成 `架构研读.md`：理解 session 链路、模型调用、事件协议和 TUI/App 同步。
- 已开始 `上下文工程.md`：理解 `SessionV1 message/part`、`ModelMessage[]`、tool result、compaction 和 EventV2 的关系。
- 后续重点聚焦 Context/Compaction 方向，周期按 8 周设计。

## JD 要点总结

这份 JD 的核心不是普通应用开发，而是面向下一代 Agent Harness 的系统工程能力。可以拆成 6 类能力：

- Harness 产品架构：能参与 agent harness 的技术架构、模块边界和产品能力设计。
- Agent 核心机制：理解 LLM API、Agent Loop、Tool Use、Reasoning、Planning、Skills、MCP、Memory、Subagent、Multi-Agent。
- Context Engineering：理解 prompt、上下文选择、上下文压缩、tool result 回流、长上下文稳定性和模型适配。
- 模型与 Harness 协同：能从模型行为和真实任务反馈反推 harness 设计，和研究员/训练团队沟通。
- 工程交付能力：能在不熟悉的语言、框架、代码库里用 AI Agent 高质量完成开发和测试。
- 开源与用户感知：高强度使用 agent 产品，能理解用户反馈，并通过开源贡献展示判断力和执行力。

映射到 OpenCode，最值得投入的能力区是：

```text
Session 链路
  -> Agent Loop
  -> Tool Use
  -> Context Engineering
  -> Compaction / Summary
  -> MCP / Skills
  -> Subagent / Multi-Agent
  -> TUI/App 用户体验反馈
```

## 学习主线

### 架构主线

目标：能完整讲清楚 OpenCode 从用户输入到模型返回，再到 TUI/App 展示的链路。

重点问题：

- `prompt_async` 和 `/message` 的差异是什么。
- `SessionPrompt.prompt()` 如何创建 user message 和 parts。
- `runLoop()` 如何组织 agent、model、tools、history 和 system prompt。
- `LLM.stream()` 如何接 AI SDK 或 native runtime。
- 模型返回如何从 `AI SDK fullStream` 转成 `LLMEvent`。
- `SessionProcessor` 如何写回 `SessionV1 message/part`。
- `EventV2Bridge` 和 SSE 如何把变更推给 TUI/App。

产出：

- 能基于 `架构研读.md` 画出 1 张完整链路图。
- 能用 5 分钟讲清楚 OpenCode 的对话协议、事件协议和 UI 同步方式。

### Context 主线

目标：能从工程角度解释 OpenCode 如何管理模型上下文，而不是只会说 prompt engineering。

重点问题：

- `SessionV1 message/part` 为什么是 OpenCode 的核心对话结构。
- `MessageV2.toModelMessagesEffect()` 如何把内部历史转成 AI SDK `ModelMessage[]`。
- system prompt、agent prompt、项目指令、AGENTS.md、tools、MCP/skills 如何进入上下文。
- tool call 和 tool result 如何回流到下一轮模型请求。
- compaction/summary 什么时候触发，解决什么问题，可能引入什么信息损失。
- provider transform 为什么必要，不同模型厂商对消息和 tool call 的要求有什么差异。

产出：

- 完成并持续补充 `上下文工程.md`。
- 能说清楚 Context Engineering 和 Prompt Engineering 的区别。
- 能从一次上下文失败中定位是输入选择、消息转换、provider 适配、compaction，还是 UI 展示问题。

### Harness 主线

目标：把 OpenCode 当作一个真实 Harness 产品学习，而不是只读模型调用代码。

重点问题：

- Agent Loop 如何决定继续调用模型、执行工具、停止或 compaction。
- Tool Registry 如何注册工具，`SessionTools.resolve()` 如何决定可用工具集合。
- permission、question、shell/edit/write 等工具如何影响安全边界。
- MCP 和 Skills 如何扩展工具和上下文。
- Subagent 和 task tool 如何隔离或继承上下文。
- TUI/App 如何通过事件流表达 agent 正在做什么。

产出：

- 能把 OpenCode 对应到 JD 里的 Agent Loop、Tool Use、Skills、MCP、Subagent、Multi-Agent。
- 能给出一个自己认可的 Harness 产品改进判断，例如降低上下文膨胀、改进工具结果展示、优化 compaction 可解释性。

### 贡献主线

目标：用 issue 修复把学习转成可展示成果。

优先策略：

- 第一优先：instruction/context 加载类 bugfix。范围相对小，贴近 Context Engineering。
- 第二优先：compaction threshold/config 相关问题。贴近长上下文、模型适配和产品可控性。
- 第三优先：context usage breakdown 或 tool/MCP 上下文膨胀。贴近 Harness 用户体验和调试能力。

每个 issue 的执行模板：

```text
1. 读 issue 和相关讨论
2. 找到最小复现路径
3. 定位对应模块和数据结构
4. 写一页问题分析
5. 设计最小修复
6. 加测试或补现有测试
7. 本地验证
8. 写 PR 描述：问题、原因、修复、测试、风险
```

## 8 周计划

### 第 1 周：补完 Session 和协议链路

目标：

- 把已有 `架构研读.md` 补到能面试讲解的程度。
- 明确四层协议：`AI SDK fullStream`、`LLMEvent`、`SessionV1 message/part`、`SSE EventV2`。

研读模块：

- `session/prompt.ts`
- `session/processor.ts`
- `session/llm.ts`
- `server/routes/instance/httpapi/handlers/event.ts`
- `tui/src/context/sync.tsx`
- `app/src/context/global-sync/event-reducer.ts`

验收：

- 能解释 TUI/App 为什么不直接消费 AI SDK stream。
- 能解释 `message.updated`、`message.part.updated`、`message.part.delta` 的区别。

### 第 2 周：深入 Context Engineering

目标：

- 完成 `上下文工程.md` 的第一版闭环。
- 掌握内部 message/part 到模型消息的转换。

研读模块：

- `session/message-v2.ts`
- `provider/transform.ts`
- `session/prompt.ts`
- `schema/src/v1/session.ts`

验收：

- 能解释 user、assistant、tool、file、reasoning、patch part 如何进入或不进入模型上下文。
- 能解释 tool result 为什么需要下一轮模型请求才能转成 assistant 自然语言回复。

### 第 3 周：Instruction 和项目上下文加载

目标：

- 研究 AGENTS.md、项目指令、配置文件和 agent prompt 如何进入 system/context。
- 寻找 instruction 加载类 issue 的最小修复机会。

候选 issue：

- [#4758 custom instruction files not loaded](https://github.com/anomalyco/opencode/issues/4758)
- [#18037 large AGENTS.md consumes entire context](https://github.com/anomalyco/opencode/issues/18037)

验收：

- 写出一页 instruction 加载链路说明。
- 至少复现或验证 1 个 instruction/context 相关 issue。

### 第 4 周：Compaction 和 Summary

目标：

- 理解长上下文控制策略、触发条件和摘要写回方式。
- 准备 compaction 相关 issue 的实现方案。

研读模块：

- `session/compaction.ts`
- `session/summary.ts`
- `session/prompt.ts`
- `session/message-v2.ts`

候选 issue：

- [#8140 configurable context limit and auto-compaction threshold](https://github.com/anomalyco/opencode/issues/8140)
- [#11314 configurable context compaction](https://github.com/anomalyco/opencode/issues/11314)

验收：

- 能解释 compaction 和 summary 的差别。
- 能说清楚配置化 threshold 会影响哪些模块、测试和用户体验。

### 第 5 周：Tool/MCP/Skills 的上下文成本

目标：

- 理解工具清单、MCP server、skills 如何扩大模型上下文。
- 思考 deferred tool discovery、tool search 和 context usage breakdown 的设计价值。

研读模块：

- `tool/registry.ts`
- `session/tools.ts`
- `mcp/index.ts`
- `skill/index.ts`

候选 issue：

- [#20489 ToolSearch for deferred tool discovery](https://github.com/anomalyco/opencode/issues/20489)
- [#8625 MCP search tool to reduce context usage](https://github.com/anomalyco/opencode/issues/8625)
- [#11434 tool usage breakdown in context window](https://github.com/anomalyco/opencode/issues/11434)

验收：

- 能解释为什么工具越多不一定越好。
- 能给出一个减少 tool context 膨胀的工程设计草案。

### 第 6 周：Subagent、Task 和多 Agent 上下文

目标：

- 理解 OpenCode 如何通过 task/subagent 执行子任务。
- 研究父子任务之间的上下文继承、隔离和结果回流。

研读模块：

- `tool/task.ts`
- `session/prompt.ts`
- `session/message-v2.ts`
- `session/processor.ts`

验收：

- 能解释 subagent 和普通 tool call 的区别。
- 能说明 subagent 结果如何影响主会话上下文。

### 第 7 周：完成一个 Context/Compaction PR

目标：

- 选择一个范围可控的 issue，完成复现、修复、测试和 PR 文案。

优先顺序：

1. instruction/context 加载类 bugfix。
2. compaction threshold/config 类增强。
3. context usage breakdown 或 tool context 成本可视化。

验收：

- 本地有最小测试或手动复现记录。
- PR 描述能体现 Harness 判断：问题不只是代码 bug，也影响 agent 行为、上下文质量或开发者体验。

### 第 8 周：面试材料沉淀

目标：

- 把 OpenCode 学习和 PR 贡献整理成 DeepSeek Harness 岗位可讲的材料。

准备材料：

- 1 分钟自我介绍：为什么适合 Harness 工程。
- 5 分钟项目讲解：OpenCode 的 Agent Loop 和 Context Engineering。
- 10 分钟技术深挖：一次 issue 的定位、修复和权衡。
- 研究协作表达：如何从模型行为、真实任务和用户反馈反推 Harness 设计。

验收：

- 能把 OpenCode 的实现映射到 JD 关键词。
- 能讲清楚至少一个自己修过或深入分析过的 issue。
- 能提出 2-3 个对 Agent Harness 产品的判断，而不是只复述代码。

## 推荐 Issue 池

优先跟踪 Context/Compaction 方向：

- [#4758 custom instruction files not loaded](https://github.com/anomalyco/opencode/issues/4758)
- [#8140 configurable context limit and auto-compaction threshold](https://github.com/anomalyco/opencode/issues/8140)
- [#11314 configurable context compaction](https://github.com/anomalyco/opencode/issues/11314)
- [#11434 tool usage breakdown in context window](https://github.com/anomalyco/opencode/issues/11434)
- [#6152 session context usage](https://github.com/anomalyco/opencode/issues/6152)
- [#18037 large AGENTS.md consumes entire context](https://github.com/anomalyco/opencode/issues/18037)
- [#20489 ToolSearch for deferred tool discovery](https://github.com/anomalyco/opencode/issues/20489)
- [#8625 MCP search tool to reduce context usage](https://github.com/anomalyco/opencode/issues/8625)

选择 issue 时优先看 4 个标准：

- 是否能稳定复现。
- 是否能用小改动解决核心问题。
- 是否贴近 Context Engineering、Compaction、Tool Use 或 MCP。
- 是否能在 PR 描述里讲清楚对 agent 行为和开发者体验的影响。

## 面试表达框架

### 为什么 OpenCode 适合准备 Harness 岗位

OpenCode 不是普通聊天应用，而是完整的代码 Agent Harness。它包含：

- 用户输入和会话管理。
- Agent Loop 和多轮模型调用。
- 工具注册、权限和执行。
- 上下文构建、压缩和 provider 适配。
- MCP、Skills、LSP、Subagent 等扩展机制。
- TUI/App 基于事件协议展示 agent 执行过程。

这些模块基本覆盖 JD 里的 Harness 工程关键词。

### 如何讲 Context Engineering

可以用这句话概括：

> Prompt Engineering 关注如何写好单次 prompt；Context Engineering 关注在真实 agent loop 中，如何选择、压缩、转换和回流信息，让模型在多轮任务中持续拿到正确上下文。

在 OpenCode 里，对应链路是：

```text
SessionV1 message/part
  -> MessageV2.toModelMessagesEffect()
  -> ProviderTransform
  -> AI SDK ModelMessage[]
  -> LLM.stream()
  -> LLMEvent
  -> SessionProcessor
  -> SessionV1 message/part
```

### 如何讲 Harness Engineering

可以用这句话概括：

> Harness Engineering 是把模型能力变成稳定产品能力的工程系统，核心是 agent loop、tool use、context、memory、权限、安全边界、用户反馈和模型适配。

在 OpenCode 里，对应模块是：

- `SessionPrompt`：agent loop 编排。
- `SessionTools`：工具能力暴露。
- `SessionProcessor`：模型事件落库和工具执行。
- `MessageV2`：上下文转换。
- `ProviderTransform`：模型厂商适配。
- `EventV2Bridge`：产品交互状态同步。

## 后续维护方式

每完成一个阶段，在本文下追加简短记录：

```text
日期：
阶段：
读过的模块：
关键理解：
发现的问题：
候选 issue：
下一步：
```

每准备一个 issue，在 `packages/docs/parker/` 下单独新增一篇 issue 研读笔记，建议命名：

```text
issue-xxxx-主题.md
```

每篇 issue 笔记至少包含：

- 背景和用户影响。
- 复现路径。
- 涉及模块。
- 根因分析。
- 修复方案。
- 测试计划。
- PR 描述草稿。
