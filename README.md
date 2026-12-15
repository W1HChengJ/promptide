# Promptide 意澄 2.2.0

**[打开网页版 ↗](https://w1hchengj.github.io/promptide/)　·　[下载 Skill（ZIP）](https://github.com/W1HChengJ/promptide/raw/refs/heads/main/Promptide-Skill.zip)　·　[查看技能说明](skills/promptide/SKILL.md)**

把一句模糊的想法整理成可以直接交给 AI 的提示词。

## 选择适合你的方式

**聊天框旁一键优化**　[下载 Chrome / Edge 扩展](https://github.com/W1HChengJ/promptide/raw/refs/heads/main/browser/Promptide-Extension.zip)　·　[图文安装教程](browser/README.md)。解压后加载一次，在 ChatGPT、Claude、Gemini、DeepSeek 网页直接选模式。无需启动服务，填回后由你发送。

**直接用网页**　选精简、智能、专家或深度模式，默认使用本地规则。无需密钥。也可选「对话协作」，通过复制请求、粘贴回复使用已有的 AI 对话。

**连接 API**　在 HTTPS 网页或可信的本地 HTML 中打开「本地引擎 → AI 模型」。可选 DeepSeek 或支持跨域的 HTTPS Chat Completions 接口。核对地址后使用自己的短期、限额密钥。网页代码与有权限的扩展可读取密钥。密钥只留在页面内存，刷新或断开即清除。模型会收到当前任务、问答、资料文字和修订所需的稿件。测试和生成都可能收费。不要把密钥写进仓库。服务商要求密钥保留在后端时请使用自己的受控服务。

## DeepSeek Harness 插件

打开「插件 → 添加插件」，粘贴下方仓库地址。先查看 [插件清单](package.json)、[技能注册](harness/host.mjs) 和 [输入框菜单](harness/client.js)，信任来源后安装并启用。按客户端提示重新加载或重启。

```text
https://github.com/W1HChengJ/promptide
```

在新会话的输入框旁选择「意澄 → 专家模式」，或者直接输入下方命令。切换模式只改草稿开头的指令，保留正文，确认后手动发送。插件复用 Harness 的模型与额度，无需启动意澄网页或提供额外密钥。若已手动安装同名 Skill，优先核对是否仍在加载旧副本。

```text
/promptide 专家模式 我想做一个家庭记账工具，完全离线又想异地同步。
```

支持具备技能服务与会话输入槽的 Harness 版本。若工具栏不可用，可以用 /promptide。安装遇到网络问题时可改用独立 Skill。卸载插件请在 Harness 插件页操作。[官方安装说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-plugin-manager/README.zh.md)

## Codex 与独立 Skill

点击「下载 Skill（ZIP）」并解压。将下方说明里的技能目录放到 Codex 或其他兼容智能体中，重新打开会话。Skill 使用智能体已连接的模型，根据你的描述和回答继续澄清。

> 例如，在 Codex 中输入 `$promptide 帮我规划一个能离线使用的记账软件，先确认需求，再给开发提示词。`

## 安装

1. 如果拿到的是 ZIP，先解压。进入 `skills`，找到直接包含 `SKILL.md` 的 `promptide` 文件夹。
2. 将整个 `promptide` 文件夹复制到下表中的一个技能目录。个人安装对自己的多个项目生效。只想在当前项目使用时，选择项目目录。
3. 检查最终路径。例如，在 Windows 上个人安装 Codex 技能后，应存在 `%USERPROFILE%\.agents\skills\promptide\SKILL.md`。重新打开会话，从技能列表选择意澄或输入 `$promptide`。

| 工具 | 个人技能目录 | 项目技能目录 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/` | `.agents/skills/` |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.zh.md) | `~/.dsh/skills/` 或 `$DSH_HOME/skills/` | `.dsh/skills/` |
| 其他支持 Agent Skills 的工具 | 参照工具的技能目录约定 | 核心规则都在 SKILL.md 中，界面元数据可选 |

`~` 指当前用户的主目录。DeepSeek Harness 需启用文件系统技能发现。如果它已扫描 Codex 所用的 `.agents/skills/`，只需安装一次。升级时先查看旧文件是否有自己添加的规则，有改动请保留副本并手动合并。避免出现两层 `promptide` 或在同一个智能体中加载多个副本。

## 试用

在 Codex 中可直接复制以下内容。在 DeepSeek Harness 中也可说“使用 promptide 技能，把下面的想法整理成提示词”。

```text
$promptide 专家模式。我想开发一个完全离线的家庭记账工具，
家里三个人要实时共享账本。先帮我明确首版需求，不写代码。
```

意澄可能先问家人是否在同一网络下使用。如果你补充“分住两地，允许联网时再同步”，下一步就可以讨论多人修改同一笔记录时如何处理。具体问法跟随你的答案变化。

| 模式 | 适用场景 |
| --- | --- |
| 精简 | 已清楚要什么，直接改写，不追问 |
| 智能（默认） | 只澄清会改变结果的歧义 |
| 专家（兼容「专业模式」） | 希望提前发现专业前提、证据缺口或验收问题 |
| 深度 | 有多个目标或限制，需逐轮厘清取舍和失败条件 |

信息充分时各模式都可以直接出稿。可随时说“按现有信息生成，标出假设”。输出后也可以继续修订，例如“保留其余决定，只改成先做原型”。

## 运行方式

本技能只包含文字规则与界面元数据。它依靠所在智能体的模型与可用工具，无需启动意澄网站或另填密钥。模型能力、数据传递与费用由所在智能体和服务商决定。对专业结论或引用，请结合可信材料核验。

如果下载的仓库根目录同时包含 `index.html`，可以用浏览器打开网页体验版。网页与本技能可各自独立使用。
