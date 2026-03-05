# claude-code-best-practice
熟能生巧，让 Claude 更完美

> 📌 原始仓库：[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)

![Last Updated](https://img.shields.io/badge/Last_Updated-Mar_05%2C_2026_4%3A28_PM_PKT-white?style=flat&labelColor=555) <a href="https://github.com/shanraisshan/claude-code-best-practice/stargazers"><img src="https://img.shields.io/github/stars/shanraisshan/claude-code-best-practice?style=flat&label=%E2%98%85&labelColor=555&color=white" alt="GitHub Stars"></a>

[![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/tree/main/best-practice/) *点击此徽章查看最新最佳实践*<br>
[![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/tree/main/implementation/) *点击此徽章查看本仓库中的实现*<br>
[![编排工作流](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/orchestration-workflow.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/orchestration-workflow/orchestration-workflow.md) *点击此徽章查看 Command → Agent → Skill 编排工作流*

<p align="center">
  <img src="https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/claude-jumping.svg" alt="Claude Code 吉祥物跳跃" width="120" height="100">
</p>

<p align="center">
  <img src="https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/slider/boris-slider.gif" alt="Boris Cherny 谈 Claude Code" width="600"><br>
  Boris Cherny 于 X（<a href="https://x.com/bcherny/status/2007179832300581177">推文 1</a> · <a href="https://x.com/bcherny/status/2017742741636321619">推文 2</a> · <a href="https://x.com/bcherny/status/2021699851499798911">推文 3</a>）
</p>


## 核心概念

| 功能 | 位置 | 描述 |
|------|------|------|
| [**命令（Commands）**](https://code.claude.com/docs/en/skills) | `.claude/commands/<name>.md` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-commands.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/implementation/claude-commands-implementation.md) 工作流的入口提示 — 使用 `/command-name` 调用 |
| [**子代理（Sub-Agents）**](https://code.claude.com/docs/en/sub-agents) | `.claude/agents/<name>.md` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-subagents.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/implementation/claude-subagents-implementation.md) 拥有独立名称、颜色、工具、权限和模型的自定义代理 |
| [**技能（Skills）**](https://code.claude.com/docs/en/skills) | `.claude/skills/<name>/SKILL.md` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-skills.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/implementation/claude-skills-implementation.md) 可复用的知识、工作流和斜杠命令 — 按需加载或使用 `/skill-name` 调用 |
| [**工作流（Workflows）**](https://code.claude.com/docs/en/common-workflows) | [`.claude/commands/weather-orchestrator.md`](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/commands/weather-orchestrator.md) | [![编排工作流](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/orchestration-workflow.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/orchestration-workflow/orchestration-workflow.md) |
| [**钩子（Hooks）**](https://code.claude.com/docs/en/hooks) | `.claude/hooks/` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-voice-hooks) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/tree/main/.claude/hooks/) 在特定事件上于代理循环外运行的确定性脚本 |
| [**MCP 服务器**](https://code.claude.com/docs/en/mcp) | `.claude/settings.json`、`.mcp.json` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-mcp.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.mcp.json) 通过模型上下文协议连接外部工具、数据库和 API |
| [**插件（Plugins）**](https://code.claude.com/docs/en/plugins) | 可分发包 | 技能、子代理、钩子和 MCP 服务器的捆绑包 · [市场](https://code.claude.com/docs/en/discover-plugins) |
| [**设置（Settings）**](https://code.claude.com/docs/en/settings) | `.claude/settings.json` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-settings.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/settings.json) 层级配置系统 · [权限](https://code.claude.com/docs/en/permissions) · [模型配置](https://code.claude.com/docs/en/model-config) · [输出样式](https://code.claude.com/docs/en/output-styles) · [沙箱](https://code.claude.com/docs/en/sandboxing) · [快捷键](https://code.claude.com/docs/en/keybindings) · [快速模式](https://code.claude.com/docs/en/fast-mode) |
| [**状态栏（Status Line）**](https://code.claude.com/docs/en/statusline) | `.claude/settings.json` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-status-line) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/settings.json) 可自定义的状态栏，显示上下文用量、模型、费用和会话信息 |
| [**记忆（Memory）**](https://code.claude.com/docs/en/memory) | `CLAUDE.md`、`.claude/rules/`、`~/.claude/rules/`、`~/.claude/projects/<project>/memory/` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-memory.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/CLAUDE.md) 通过 CLAUDE.md 文件和 `@path` 导入实现持久化上下文 · [自动记忆](https://code.claude.com/docs/en/memory) · [规则](https://code.claude.com/docs/en/memory#organize-rules-with-clauderules) |
| [**检查点（Checkpointing）**](https://code.claude.com/docs/en/checkpointing) | 自动（基于 git） | 自动追踪文件编辑，支持回退（`Esc Esc` 或 `/rewind`）和定向摘要 |
| [**CLI 启动参数**](https://code.claude.com/docs/en/cli-reference) | `claude [flags]` | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-cli-startup-flags.md) 用于启动 Claude Code 的命令行参数、子命令和环境变量 |
| **AI 术语** | | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-codex-cursor-gemini/blob/main/reports/ai-terms.md) 代理工程 · 上下文工程 · 氛围编程 |
| [**最佳实践**](https://code.claude.com/docs/en/best-practices) | | 官方最佳实践 · [提示词工程](https://github.com/anthropics/prompt-eng-interactive-tutorial) · [扩展 Claude Code](https://code.claude.com/docs/en/features-overview) |

### 🔥 热门

| 功能 | 位置 | 描述 |
|------|------|------|
| [**代理团队（Agent Teams）**](https://code.claude.com/docs/en/agent-teams) | `.claude/agents/<name>.md` | 多个代理在同一代码库上并行工作，共享任务协调 |
| [**语音模式（Voice Mode）**](https://x.com/trq212/status/2028628570692890800) | 内置命令 | 语音提示 - 输入 /voice 激活 |
| [**远程控制（Remote Control）**](https://code.claude.com/docs/en/remote-control) | 内置命令 | 从任何设备继续本地会话 — 手机、平板或浏览器 · [无头模式](https://code.claude.com/docs/en/headless) |
| [**Git Worktrees**](https://code.claude.com/docs/en/common-workflows) | 内置 | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://x.com/bcherny/status/2025007393290272904) 用于并行开发的隔离 git 分支 — 每个代理拥有独立的工作副本 |
| [**Ralph Wiggum 循环**](https://github.com/anthropics/claude-code/tree/main/plugins/ralph-wiggum) | 插件 | [![最佳实践](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/best-practice.svg)](https://github.com/ghuntley/how-to-ralph-wiggum) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/novel-llm-26) 用于长时间运行任务的自主开发循环 — 迭代直到完成 |

<a id="orchestration-workflow"></a>

## <a href="https://github.com/shanraisshan/claude-code-best-practice/blob/main/orchestration-workflow/orchestration-workflow.md"><img src="https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/orchestration-workflow-hd.svg" alt="编排工作流"></a>

请参阅 [orchestration-workflow](https://github.com/shanraisshan/claude-code-best-practice/blob/main/orchestration-workflow/orchestration-workflow.md) 了解 **Command → Agent → Skill** 模式的实现细节。


<p align="center">
  <img src="https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/command-skill-agent-flow.svg" alt="Command Skill Agent 架构流程" width="100%">
</p>

![使用方法](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/how-to-use.svg)

```bash
claude
/weather-orchestrator
```

| 组件 | 角色 | 示例 |
|------|------|------|
| **命令（Command）** | 入口点，用户交互 | [`/weather-orchestrator`](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/commands/weather-orchestrator.md) |
| **代理（Agent）** | 使用预加载技能获取数据（代理技能） | [`weather-agent`](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/agents/weather-agent.md) 搭配 [`weather-fetcher`](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/skills/weather-fetcher/SKILL.md) |
| **技能（Skill）** | 独立创建输出（技能） | [`weather-svg-creator`](https://github.com/shanraisshan/claude-code-best-practice/blob/main/.claude/skills/weather-svg-creator/SKILL.md) |

## 开发工作流
- [跨模型 Claude Code + Codex](https://github.com/shanraisshan/claude-code-best-practice/blob/main/development-workflows/cross-model-workflow/cross-model-workflow.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/development-workflows/cross-model-workflow/cross-model-workflow.md)
- [RPI](https://github.com/shanraisshan/claude-code-best-practice/blob/main/development-workflows/rpi/rpi-workflow.md) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-best-practice/blob/main/development-workflows/rpi/rpi-workflow.md)
- [Boris 2026年2月工作流](https://x.com/bcherny/status/2017742741636321619)
- [Ralph 插件与沙箱](https://www.youtube.com/watch?v=eAtvoGlpeRU) [![已实现](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/implemented.svg)](https://github.com/shanraisshan/novel-llm-26)
- [Human Layer RPI - 研究规划实现](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- [AgentOs - 2026年有些过度（Brian Casel）](https://www.youtube.com/watch?v=0hdFJA-ho3c)
- [Github Speckit](https://github.com/github/spec-kit)
- [GSD - 搞定它](https://github.com/glittercowboy/get-shit-done)
- [OpenSpec OPSX](https://github.com/Fission-AI/OpenSpec/blob/main/docs/opsx.md)
- [Superpower](https://github.com/obra/superpowers)
- [Andrej Karpathy 工作流](https://github.com/forrestchang/andrej-karpathy-skills)
- [Clawd Bot 创建者工作流](https://www.youtube.com/watch?v=8lF7HmQ_RgY)

## 技巧与窍门

![Shayan](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/shayan.svg)

■ **工作流**
- [CLAUDE.md](https://code.claude.com/docs/en/memory) 每个文件应控制在 [200 行](https://code.claude.com/docs/en/memory#write-effective-instructions)以内。[humanlayer 中为 60 行](https://www.humanlayer.dev/blog/writing-a-good-claude-md)（[仍不能 100% 保证](https://www.reddit.com/r/ClaudeCode/comments/1qn9pb9/claudemd_says_must_use_agent_claude_ignores_it_80/)）。
- 在单体仓库中使用[多个 CLAUDE.md](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-memory.md) — 祖先 + 后代加载
- 使用 [.claude/rules/](https://code.claude.com/docs/en/memory#organize-rules-with-clauderules) 拆分大型指令
- 使用[命令](https://code.claude.com/docs/en/skills)来定义工作流，而非[子代理](https://code.claude.com/docs/en/sub-agents)
- 创建功能特定的[子代理](https://code.claude.com/docs/en/sub-agents)（额外上下文）搭配[技能](https://code.claude.com/docs/en/skills)（渐进式披露），而非通用 QA、后端工程师
- [/memory](https://code.claude.com/docs/en/memory)、constitution.md 不能保证任何事情
- 避免代理呆滞区，在上下文使用到 50% 时手动执行 /compact
- 始终以[计划模式](https://code.claude.com/docs/en/common-workflows)开始
- 对于较小的任务，原生 Claude Code 比任何工作流都更好
- 在单体仓库中使用[子文件夹中的技能](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-skills-for-larger-mono-repos.md)
- 使用 [tmux 代理团队](https://code.claude.com/docs/en/agent-teams)和 [git worktrees](https://x.com/bcherny/status/2025007393290272904) 进行并行开发
- 使用 [Ralph Wiggum 插件](https://github.com/shanraisshan/novel-llm-26)处理长时间运行的自主任务
- 在提示词中使用 ultrathink 关键词以获得[高强度推理](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#tips-and-best-practices)
- 使用 [/model](https://code.claude.com/docs/en/model-configuration) 选择模型和推理，[/context](https://code.claude.com/docs/en/context-management) 查看上下文用量，[/usage](https://code.claude.com/docs/en/usage-billing) 设置每周限额，[/config](https://code.claude.com/docs/en/settings) 配置设置

■ **每日**
- 每天[更新](https://code.claude.com/docs/en/setup) Claude Code，并在开始工作前阅读[更新日志](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)
- 在 Reddit 上关注 [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/)、[r/ClaudeCode](https://www.reddit.com/r/ClaudeCode/)
- 在 X 上关注 [Boris](https://x.com/bcherny)、[Thariq](https://x.com/trq212)、[Cat](https://x.com/_catwu)、[Lydia](https://x.com/lydiahallie)

■ **每小时**
- 频繁提交，任务完成后立即提交。

■ **工具**
- 使用 [iTerm](https://iterm2.com/)/[Ghostty](https://ghostty.org/)/[tmux](https://github.com/tmux/tmux) 终端，而非 IDE（[VS Code](https://code.visualstudio.com/)/[Cursor](https://www.cursor.com/)）
- 使用 [Wispr Flow](https://wisprflow.ai) 进行语音提示（10 倍生产力）
- 使用 [claude-code-voice-hooks](https://github.com/shanraisshan/claude-code-voice-hooks) 获取 Claude 反馈
- 使用[状态栏](https://github.com/shanraisshan/claude-code-status-line)保持上下文感知和快速压缩
- 使用 [/permissions](https://code.claude.com/docs/en/permissions) 的通配符语法（`Bash(npm run *)`、`Edit(/docs/**)`），而非 dangerously-skip-permissions
- 使用 [/sandbox](https://code.claude.com/docs/en/sandboxing) 通过文件和网络隔离减少权限提示
- 探索 [settings.json](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-settings.md) 的功能，如[输出样式](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-settings.md#display--ux)（例如学习新代码库时使用"解释模式"）、[计划目录](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-settings.md#plans-directory)、[加载动词](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-settings.md#display--ux)以获得个性化体验
- 使用 [/rename](https://code.claude.com/docs/en/cli-reference) 重命名重要会话（如 [todo 重构任务]），之后使用 [/resume](https://code.claude.com/docs/en/cli-reference) 继续

■ **调试**
- [/doctor](https://code.claude.com/docs/en/cli-reference)
- 总是让 Claude 将需要查看日志的终端作为后台任务运行，以便更好地调试
- 使用 MCP（[Claude in Chrome](https://code.claude.com/docs/en/chrome)、[Playwright](https://github.com/microsoft/playwright-mcp)、[Chrome DevTools](https://developer.chrome.com/blog/chrome-devtools-mcp)）让 Claude 自行查看 Chrome 控制台日志
- 提供问题截图
- 使用不同的模型进行 QA — 例如用 [Codex](https://github.com/shanraisshan/codex-cli-best-practice) 审查计划和实现

![Boris Cherny + 团队](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/boris-team.svg)

- [让 Claude 使用 AskUserQuestion 工具采访你（Thariq）| 2025/12/28](https://x.com/trq212/status/2005315275026260309) ● [推文](https://x.com/trq212/status/2005315275026260309)
- [Boris 设置 - 5 个技巧 | 2026/01/03](https://x.com/bcherny/status/2007179832300581177) ● [推文](https://x.com/bcherny/status/2007179832300581177)
- [Claude Code 团队自己的 10 个技巧 | 2026/02/01](https://x.com/bcherny/status/2017742741636321619) ● [推文](https://x.com/bcherny/status/2017742741636321619)
- [人们自定义 Claude 的 12 种方式 | 2026/02/12](https://github.com/shanraisshan/claude-code-best-practice/blob/main/tips/claude-boris-tips-feb-26.md) ● [推文](https://x.com/bcherny/status/2021699851499798911)
- [Git Worktrees - Boris 的 5 种使用方式 | 2026/02/21](https://x.com/bcherny/status/2025007393290272904) ● [推文](https://x.com/bcherny/status/2025007393290272904)
- [像代理一样思考 - 构建 Claude Code 的经验（Thariq）| 2026/02/28](https://x.com/trq212/status/2027463795355095314) ● [文章](https://x.com/trq212/status/2027463795355095314)

## ☠️ 初创公司 / 商业

| Claude 功能 | 被替代者 |
|-|-|
|[**语音模式**](https://x.com/trq212/status/2028628570692890800)|[Wispr Flow](https://wisprflow.ai)、[SuperWhisper](https://superwhisper.com/)|
|[**远程控制**](https://code.claude.com/docs/en/remote-control)|[OpenClaw](https://openclaw.ai/)
|[**协作（Cowork）**](https://code.claude.com/docs/en/cowork)|[OpenAI Operator](https://openai.com/operator)、[AgentShadow](https://agentshadow.ai)
|[**任务（Tasks）**](https://x.com/trq212/status/2014480496013803643)|[Beads](https://github.com/steveyegge/beads)
|[**计划模式**](https://code.claude.com/docs/en/common-workflows)|[Agent OS](https://github.com/buildermethods/agent-os)|
|[**技能 / 插件**](https://code.claude.com/docs/en/plugins)|YC AI 套壳初创公司（[reddit](https://reddit.com/r/ClaudeAI/comments/1r6bh4d/claude_code_skills_are_basically_yc_ai_startup/)）|

<a id="billion-dollar-questions"></a>
![价值十亿美元的问题](https://github.com/shanraisshan/claude-code-best-practice/raw/main/!/tags/billion-dollar-questions.svg)

**记忆与指令（4 个）**

1. CLAUDE.md 里到底应该放什么 — 什么不该放？
2. 如果已经有了 CLAUDE.md，还需要单独的 constitution.md 或 rules.md 吗？
3. 应该多久更新一次 CLAUDE.md，如何判断它已经过时？
4. 为什么 Claude 仍然会忽略 CLAUDE.md 中的指令 — 即使全大写写着 MUST？（[reddit](https://reddit.com/r/ClaudeCode/comments/1qn9pb9/claudemd_says_must_use_agent_claude_ignores_it_80/)）

**代理、技能与工作流（3 个）**

1. 什么时候应该用命令 vs 代理 vs 技能 — 什么时候原生 Claude Code 就够了？
2. 随着模型的改进，应该多久更新一次你的代理、命令和工作流？
3. 给子代理详细的人设描述能提升质量吗？一个"完美的"研究/QA 子代理人设/提示词长什么样？

**规格文档与文档（3 个）**

1. 仓库中每个功能都应该有一个 markdown 格式的规格文档吗？
2. 需要多久更新一次规格文档，以防在实现新功能后变得过时？
3. 实现新功能时，如何处理对其他功能规格文档的连锁影响？

## 报告

| 报告 | 描述 |
|------|------|
| [Agent SDK vs CLI 系统提示词](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-agent-sdk-vs-cli-system-prompts.md) | Claude CLI 和 Agent SDK 输出可能不同的原因 — 系统提示词架构和确定性 |
| [浏览器自动化 MCP 对比](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-in-chrome-v-chrome-devtools-mcp.md) | Playwright、Chrome DevTools 和 Claude in Chrome 的自动化测试对比 |
| [全局 vs 项目设置](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-global-vs-project-settings.md) | 哪些功能仅限全局（`~/.claude/`）vs 双作用域，包括任务和代理团队 |
| [单体仓库中的技能发现](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-skills-for-larger-mono-repos.md) | 大型单体仓库项目中技能的发现和加载方式 |
| [代理记忆前置元数据](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-agent-memory.md) | 子代理的持久记忆作用域（`user`、`project`、`local`）— 让代理跨会话学习 |
| [高级工具使用模式](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-advanced-tool-use.md) | 程序化工具调用（PTC）、工具搜索和工具使用示例 |
| [用量、速率限制与额外用量](https://github.com/shanraisshan/claude-code-best-practice/blob/main/reports/claude-usage-and-rate-limits.md) | 用量命令（`/usage`、`/extra-usage`、`/cost`）、速率限制和按用量付费溢出计费 |
