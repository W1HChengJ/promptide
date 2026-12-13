# Promptide 意澄 · Agent Skill

把不完整的想法改写成可交给 AI 的任务。先确认少量影响结果的条件，再输出可以复制的提示词。支持工程性能、产品规划与制作、科研讨论、写作、数据分析和其他任务。只交付指令，不直接执行里面的任务。

## 安装

将本包里的 `skills/promptide` 整个目录复制到智能体扫描的技能目录。只装一份，已有同名文件请先核对。目录的直接下一层应是 `promptide/SKILL.md`。

| 工具 | 个人技能目录 | 项目技能目录 |
| --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `~/.agents/skills/` | `.agents/skills/` |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.zh.md) | `~/.dsh/skills/` 或指定的 DSH_HOME 下的 skills | `.dsh/skills/` |
| 其他支持 Agent Skills 的工具 | 参照工具的技能目录约定 | 只需要 SKILL.md，界面元数据可选 |

Windows 的 `~` 指当前用户主目录。DeepSeek Harness 需启用文件系统技能发现。若已放在两个工具共同扫描的 .agents/skills 下，无需重复安装。本技能只包含文字说明，不附带可执行脚本，不需要独立的 API 密钥。使用的模型、权限、费用与数据传递由所在智能体管理。

## 试用

重新打开会话，从技能列表选择 promptide。Codex 中可以输入 `$promptide` 并附上原话。在 DeepSeek Harness 中可明确要求“使用 promptide 技能，帮我把下面的需求整理成提示词”。

可以在原话开头指定模式。精简直接改写，智能只确认关键分歧，专业核实方法与验收依据，深度结合答案逐轮追问取舍和验证办法。默认使用智能模式。原话已经足够清楚时可直接成稿。

- 我准备做一次全站性能优化。先评估瓶颈，不要改代码。
- 我想做一款帮助独立创作者整理素材的产品，先确认首版边界，再生成给开发者的指令。
- 请帮我讨论教育领域的科研选题。区分已有证据和假说，不要虚构文献。

这是一份可独立使用的技能。与网页一起分发时，仓库根目录的 index.html 是可离线打开的体验版。
