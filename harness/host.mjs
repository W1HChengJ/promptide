import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

// A bundled provider is lower priority than a user's own local copy.
export const name='promptide-skill'
export const inject=['skills']
const directory=new URL('../skills/promptide/',import.meta.url)
const locator=new URL('SKILL.md',directory)
const declaration={
  name:'promptide',
  description:'意澄 · 澄清想法、发现专业盲点并生成提示词。支持精简、智能、专家、深度四种模式。仅希望直接执行任务时不使用。',
  invocation:{modelInvocable:true,userInvocable:true},
  source:'bundled',
  provider:'promptide-bundled',
  resourceBase:{kind:'directory',path:fileURLToPath(directory)}
}

export function apply(ctx){
  ctx.skills.registerProvider(()=>({
    name:declaration.provider,
    async list(){
      return [{...declaration,rank:600,locator}]
    },
    async get(){
      const markdown=await readFile(locator,'utf8')
      const content=markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'').trim()
      if(!content)throw Error('意澄的技能文件为空，请重新安装插件。')
      return {...declaration,content}
    }
  }))
}
