// Loaded by Harness in web and desktop sessions. Only edit the command prefix.
// Never submit, replace the whole draft, or touch the user's selected range.
window.__ModuleLoader__.load({
  id:'dsh-plugin-promptide',
  factory(require){
    const {createElement:el,useState}=require('react')
    const slot='conversation.input.left'
    const modes=['精简','智能','专家','深度']
    const prefix=/^\/promptide(?:[ \t]+(精简|智能|专家|深度)模式)?(?:[ \t]+|$)/
    function Promptide({inputActions,useInput}){
      const state=useInput(s=>s)
      const [warn,setWarn]=useState(false)
      if(!state||!inputActions||typeof state.draft!=='string')return null
      const match=state.draft.match(prefix)
      const blocked=state.phase!=='plain'||(!match&&/^\s*\//.test(state.draft))
      const label=warn?'草稿有变化，请重新选择模式':blocked?'当前草稿有其他命令或正在发送':'意澄 · 选择模式，在草稿开头插入指令，确认后手动发送'
      function choose(event){
        const mode=event.target.value
        if(blocked||(!modes.includes(mode)&&!(match&&mode==='off')))return
        const span=inputActions.captureInsertion()
        if(span.draftRev!==state.draftRev){setWarn(true);return}
        const text=mode==='off'?'':'/promptide '+mode+'模式 '
        const ok=inputActions.insertText(text,{...span,start:0,end:match?.[0].length||0})
        setWarn(!ok)
      }
      return el('select',{
        title:label,'aria-label':label,value:match?.[1]||'',onChange:choose,disabled:blocked,
        style:{font:'inherit',fontSize:12,lineHeight:'20px',border:'1px solid currentColor',borderRadius:8,
          padding:'2px 4px',maxWidth:'6.8em',color:warn?'#bc580a':'inherit',background:'transparent',cursor:blocked?'default':'pointer'}
      },el('option',{value:'',disabled:true},warn?'请重试':'意澄'),
      ...modes.map(m=>el('option',{key:m,value:m},m+'模式')),
      match?el('option',{value:'off'},'移除指令'):null)
    }
    return {inject:['slots'],apply(ctx){
      ctx.slots.inject(slot,()=>ctx.slots.register({name:slot,id:'promptide-modes',order:80},Promptide))
    }}
  }
})
