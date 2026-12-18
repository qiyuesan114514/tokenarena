"use strict";

// 只从主菜单进入，读文件不等于写入，离开预览后，过期的异步读取不能操作新面板
const backupUI = (() => {
  let panel, sequence=0, plan=null, committed=false;
  const view=id=>panel.querySelector("#backup-"+id);
  function tell(message, bad=false) {
    view("status").textContent=message;
    view("status").classList.toggle("bad",bad);
  }
  function show() {
    plan=null;
    committed=false;
    dt("backup",`<section class="dialog save-panel" aria-labelledby="backup-title">
      <header><h2 id="backup-title">存档迁移</h2><button class="sub" data-action="backup-export">导出备份</button>
        <label class="save-file">选择备份<input id="backup-file" type="file" accept=".json,application/json" aria-label="选择备份文件"></label></header>
      <div class="save-scroll" tabindex="0" role="region" aria-label="导入预览">
        <div id="backup-status" role="status" aria-live="polite">选一个 JSON 文件，先预览再导入</div>
        <div id="backup-preview">
          <div class="save-tip">旧目录先点「导出备份」，新目录缺进度再导入</div>
          <div class="save-tip">从 v19 迁移？先看压缩包里的迁移说明</div>
        </div>
      </div>
      <footer><button class="sub" data-action="backup-back">返回设置</button>
        <button class="primary" id="backup-apply" data-action="backup-apply" disabled>确认导入</button></footer>
    </section>`);
    panel=T.querySelector(".save-panel");
    view("file").addEventListener("change",readFile);
  }
  function download() {
    // 导出期间不让旧的文件读取回调盖掉提示；补存会使已打开的导入预览失效
    sequence++;
    const retry=typeof recordStore!=="undefined" && recordStore.pendingScore;
    const reset=retry && !!plan;
    if (reset) {
      plan=null;
      view("apply").disabled=true;
      view("preview").replaceChildren();
    }
    panel.querySelector(".save-scroll").scrollTop=0;
    try {
      collection.flush();
      const json=saveArchive.exportText();
      const link=document.createElement("a");
      const href=URL.createObjectURL(new Blob([json],{type:"application/json"}));
      link.href=href;
      link.download="TokenArena-v20.6-"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+".json";
      link.hidden=true;
      document.body.append(link);
      try {link.click();} finally {link.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);}
      tell(reset?"已发起下载，导入前请重新选择备份":"已发起下载，换设备前记得确认文件存好了");
    } catch (error) {
      tell(error.message||"导出失败，请检查浏览器存储权限",true);
    }
  }
  function row(tag, text, cls="") {
    const node=document.createElement(tag);
    node.className=cls;node.textContent=text;
    return node;
  }
  function choice(id,text) {
    const line=document.createElement("label");
    const input=document.createElement("input");
    input.type="checkbox"; input.id="backup-"+id; input.checked=false;
    line.className="save-choice";line.append(input,row("span",text));
    return line;
  }
  function renderPreview(next) {
    const preview=view("preview");
    const when=new Date(next.createdAt);
    tell((next.source===20?"v20 系列备份":"v"+next.source+" 备份")+(Number.isNaN(+when)?"":" · "+when.toLocaleString("zh-CN")));
    for (const slot of next.slots) {
      if(!slot.incoming && !slot.local) continue;
      const block=document.createElement("div");
      block.className="save-slot";
      block.append(row("b",slot.title),row("div","备份："+(slot.incoming||"无进度")));
      if(slot.local)block.append(row("div","本机："+slot.local,"save-local"));
      if(slot.conflict) block.append(choice("replace-"+slot.id,"用备份替换"+slot.title+"（不选就保留本机）"));
      else if(!slot.local&&slot.incoming)block.append(row("div","写入空位","save-new"));
      preview.append(block);
    }
    for(const line of next.summary)preview.append(row("div",line,"save-tip"));
    if(next.settings)preview.append(choice("settings","同时导入设置（含试玩开关与随机地图顺序）"));
    view("apply").disabled=false;
  }
  async function readFile(event) {
    const input=event.target, file=input.files?.[0];
    if (!file) return;
    input.value="";
    const ticket=++sequence;
    plan=null;
    view("apply").disabled=true;
    view("preview").replaceChildren();
    panel.querySelector(".save-scroll").scrollTop=0;
    if(file.size>saveArchive.maxBytes)return tell("文件太大了，请选择 8 MiB 以内的游戏备份",true);
    tell("正在核对备份…");
    try {
      const text=await file.text();
      if(ticket!==sequence || !input.isConnected)return;
      const next=saveArchive.preview(text);
      renderPreview(next);
      plan=next;
    } catch(error) {
      if(ticket!==sequence || !input.isConnected)return;
      tell(error.message||"读不到这个文件，请重新选择备份",true);
    }
  }
  function apply() {
    if(!plan || view("apply").disabled)return;
    const replace=plan.slots.filter(s=>s.conflict&&view("replace-"+s.id)?.checked).map(s=>s.id);
    const settings=!!view("settings")?.checked;
    view("apply").disabled=true;
    panel.querySelector(".save-scroll").scrollTop=0;
    try {
      const {written,skipped}=saveArchive.apply(plan,{replace,settings});
      if(!written) {
        tell(skipped?"本机进度已保留，没有新内容":
          plan.changes&&plan.settings&&!settings?"存档没变，想带过设置就勾选下方选项":"没有需要更新的进度");
        view("apply").disabled=false;
        return;
      }
      // 不让旧页面的内存状态把刚写入的记录冲掉
      committed=true;
      plan=null;
      dt("backup",`<section class="dialog save-panel save-done">
        <h2>已导入</h2><div id="backup-status" role="status">存档已写入${skipped?"，本机已有的进度已保留":""}</div>
        <button class="primary" data-action="backup-reload">重新载入</button></section>`);
      panel=T.querySelector(".save-panel");
    } catch(error) {
      plan=null;
      view("preview").replaceChildren();
      tell(error.message||"没能导入，请重新选择备份",true);
    }
  }
  function back() {
    if(committed){ location.reload(); return; }
    sequence++; plan=null; panel=null;
    dt("cover-settings",coverSettings());
    T.querySelector('[data-action="archive-saves"]').focus();
  }
  function action(type) {
    if(type==="escape" || type==="close" || type==="backup-back" || type==="backup-reload")return back();
    if(committed)return;
    if(type==="backup-export")download();
    if(type==="backup-apply")apply();
  }
  return {show,action,back};
})();
