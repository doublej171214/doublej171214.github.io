const $ = s => document.querySelector(s);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const cases = [
  {
    id:'relapcode', filter:'industry', title:'RELAPCODE · 核工程仿真智能体',
    role:'产品负责人', date:'2025.08 — 至今', type:'创业项目',
    summary:'让工程师用自然语言建模、排错和绘图，累计服务 4,000+ 名用户。',
    cover:`<img class="relap-logo" src="./assets/relap-logo.png" alt=""><div class="window"><img src="./assets/editor.png" alt=""></div><div class="chart"><img src="./assets/plot.png" alt=""></div>`,
    intro:'RELAP5 用一行行数字和编码描述工程模型。新用户很难看懂，熟练用户也要在手册、输入文件和报错日志之间来回切换。一次小改动，常常要反复试跑。',
    stats:[['4,000+','累计用户'],['60 / 60','分级排错测试跑通'],['83.3%','与参考卡一致']],
    sections:[
      ['从解释输入卡到执行任务','我在辅导热工流体方向学生时收集问题，又联合 3 所高校课题组做问卷验证。第一版能解释输入卡，但用户看完解释，仍要自己改参数、运行和查错。于是我把下一版的目标改为让用户在同一工作区完成一次仿真。'],
      ['把工程师留在关键步骤','我负责产品设计和核心开发。起初，建模、排错和问答各由一个子智能体负责。后来我把它们改成一套执行框架里的工具和技能，让同一任务可以连续查手册、改文件、调用程序、检查结果。用户能回看规则出处和修改位置。'],
      ['跑通之后，再比对答案','我把测试拆成两道关。在 60 道分级排错题中，程序全部运行成功，但只有 83.3% 与参考卡一致。把两项结果分开看，才能发现程序接受了修改、模型含义却可能变化的情况。另一组消融实验中，引入结构化建模规则后，平均建模耗时下降 43.4%。'],
      ['从线上试用到交付','团队提供 Web 版和客户端，向部分高校课题组交付客户端，并完成个人用户付费验证。研究院用户进一步提出了本地部署需求。']
    ],
    media:[['relap-home.webp','RELAPCODE 产品首页与工程工作区'],['editor.png','自动排错时，输入卡与运行结果并排显示'],['plot.png','提取时序数据，比较不同变量的变化']],
    links:[['访问产品','https://www.relapcode.cn/'],['查看 V2 仓库','https://github.com/doublej171214/relapcode_V2']]
  },
  {
    id:'translate',filter:'medical',title:'翻译通 · 医疗文件翻译助手',
    role:'项目负责人',date:'2026.11 — 2026.12',type:'企业项目',
    summary:'保留图表版式，逐页核对数字和术语，支持 6 种目标语言。',
    cover:`<div class="cover-brand"><span class="translate-mark">文<sub>A</sub></span>翻译通</div><div class="paper left-paper"></div><div class="paper right-paper"></div><span class="swap">⇄</span>`,
    intro:'医疗审评文件往往有上百页。校对人员既要确认专业术语和数字，又要逐个找回错位的图表、手写编号和漏译段落。我负责 PDF 翻译模块的选型、开发和验收。',
    stats:[['132 页','基准审评报告'],['11.5 秒','多语种评测平均每页'],['6 种','目标语言']],
    sections:[
      ['先区分两种文档','我用一份 132 页的欧盟药品审评报告比较开源引擎，为可提取文字的 PDF 选用 BabelDOC。针对扫描件，我另设验收要求，让印刷文字得到翻译，同时保留表格线、签名、印章和手写内容。'],
      ['扫描件为什么要留住原图','只改有把握的文字，换一批版式就容易漏译。重建整页，又可能丢掉表格线和手写标记。经过多轮试验，我转向在原图上定位印刷文字、补齐背景，再按原位置排入译文。下方的扫描表格可以对照看勾选框和线条。'],
      ['只重译出错的段落','我把客户反馈转换成段落和页面两层检查，核对术语、数字与漏译。只对命中问题的片段重译，其他译文从缓存取回复排。基准文件修正后的逐页出稿准确率相较 BabelDOC 提升 13%。'],
      ['验收与泛化','另选法、意、日、韩 4 种语言的 12 份文件，共 135 页，由独立模型逐页评审，质量均分 89.7。翻译服务已接入系统，在测试环境通过客户验收。']
    ],
    media:[['charts.webp','图表对照 · 年报饼图、表头与对应行'],['scan.webp','扫描表格 · 对照印刷文字与勾选框'],['formula.webp','数学讲义 · 保留公式与纸张背景的测试样例'],['queue.webp','翻译结果 · 支持下载、预览与原译文对照']]
  },
  {
    id:'companyos',filter:'team',title:'CompanyOS · 人机协作研发平台',
    role:'项目负责人',date:'2026.10 — 至今',type:'灵枢智脉',
    summary:'关联需求、开发和验收，让项目进展能追溯到具体任务。',
    cover:`<div class="cover-brand"><span class="cube">◈</span> CompanyOS</div><div class="nodes"><span>需求确认</span><i></i><span>Agent 开发</span><i></i><span>独立复核</span><i></i><span>人工验收</span></div>`,
    intro:'写代码更快了，为什么项目还会延期？我和 CTO 一起复盘交付记录，发现大量返工发生在验收阶段。团队对需求文档的理解有偏差，文档本身也可能没有准确反映客户的目标。',
    stats:[['9 款','竞品调研'],['3 个','人工审批节点'],['1 个','项目试点']],
    sections:[
      ['把两类偏差分开处理','我在产品需求文档里把问题分成两类。第一类是团队理解与需求文档不一致，需要给任务附上来源和验收依据。第二类是文档与客户真实需求不一致，需要把阶段成果尽早交给客户核对。'],
      ['一张任务单，两种视角','我设计交互原型并参与核心开发，把项目、模块、任务分别关联到代码仓库、工作区和 Agent 会话。管理者能从任务单看到进展摘要，开发人员可以回到执行现场检查改动。'],
      ['明确由谁验收','不同项目的知识库彼此隔离，Agent 有独立身份。开发任务在独立的 Git 工作区并行执行，合并前检查改动范围和自动化测试结果。任务经过独立复核，再交给人验收。'],
      ['试点边界','目前已打通项目创建、任务派发、Agent 执行和进展回写，在一个项目中试用。跨项目交付周期和返工率仍需更多样本验证。']
    ]
  },
  {
    id:'storage',filter:'industry',title:'储能电站运维智能体',
    role:'项目组组长',date:'2026.06 — 2026.08',type:'西清能源 · 碳中和实践',
    summary:'用约 203 秒读取并标注单仓一天的 134.35 万行数据。',
    cover:`<div class="cover-brand"><span class="battery"></span>储能运维智能体</div><div class="trace"><img src="./assets/sensor.jpeg" alt=""></div>`,
    intro:'电站的运行数据很多，但能直接用于诊断的故障样本很少。面对不同电站的报告，同一条异常曲线还可能有不同解释。我带队把专家经验写成能重复执行、可以复核的标注规则。',
    stats:[['5 + 14','运行状态与故障类别'],['约 203 秒','单仓 24 小时读取与标注'],['94.7%','平台实测标注准确率']],
    sections:[
      ['先统一标注方式','我把不同电站的报告分为规则提取组和测试组，借助 Codex 提取特征，再用另一组报告验证规则。团队最终整理出 5 类运行状态和 14 类故障，作为运维智能体的数据基础。'],
      ['一次温度异常如何复核','一组 150 个温度通道分成了 135 和 15 两簇。少数簇只是候选，我又结合簇间距离、温差和通道偏差做二次判断。脚本记录命中测点、时间窗和判定依据，便于人工回看曲线。'],
      ['在真实数据上联调','我按仓和时间窗组织任务，通过 WebSocket 连接 TDengine，交付标注脚本、测试结果和技术报告。一次单仓联调中，读取并标注 134.35 万行数据约用 203 秒。'],
      ['团队协作','我负责自动标注与证据记录。团队其他成员进一步开展热失控预警、寿命预测、数据增强和风险约束调度研究。']
    ],
    media:[['sensor.jpeg','技术报告选图 · 温度传感器异常的候选通道与参考曲线'],['storage.png','团队实践海报选图 · 数据标注与后续模型、决策研究的关系']]
  },
  {
    id:'pmi',filter:'team',title:'PMi Copilot · 飞书项目管理智能体',
    role:'研发实习生',date:'2026.08 — 2026.09',type:'清研精准',
    summary:'依据任务依赖和工作日历重算排期，把延期风险发给真正受影响的人。',
    cover:`<div class="cover-brand">PMi Copilot</div><img class="robot" src="./assets/pmi.webp" alt=""><div class="notice">任务风险日报 <span>查看受影响任务 →</span></div>`,
    intro:'同一个延期，研发成员想知道自己什么时候开工，项目经理要判断里程碑能否守住，管理者则关心哪些项目需要介入。我分别访谈这些角色，再把三种需求放进同一个飞书机器人。',
    sections:[
      ['延期一天，哪些任务真的要动？','我用依赖图组织任务，对比变更前后的最早开始日期。假设一个任务要等设计和接口都完成，设计晚了一天，但接口原本就要再等两天，此时后续任务无需改期。只有缓冲不够时，才结合工作日历顺延。'],
      ['把提醒送进日常协作','通过飞书 API 和 SDK 接入立项与需求审批，搭建自动上报、晨晚报和风险预警。成员接收与自己相关的任务，管理者查看多个项目的汇总。'],
      ['验证常驻任务','完成真实环境联调，并测试多任务并发和状态恢复，检查工作流中断后能否接续处理。团队部署了晨晚报与风险任务预警。']
    ],

  }
];
const grid = $('#projects');
grid.innerHTML = cases.map(c => `<a class="project" href="#${c.id}" data-category="${c.filter}">
  <div class="cover ${c.id}" aria-hidden="true">${c.cover}</div>
  <div class="caption"><h3>${c.title}</h3>${icon('arrow')}</div>
  <p>${c.summary}</p><div class="meta">${c.role} <span>/</span> ${c.date}</div></a>`).join('');
document.querySelectorAll('.filters button').forEach(btn=>btn.onclick=()=>{
  for(const item of btn.parentNode.children) item.setAttribute('aria-pressed',item===btn);
  let count=0;
  for(const card of grid.children){
    card.hidden = btn.dataset.filter!=='all' && card.dataset.category!==btn.dataset.filter;
    if(!card.hidden) count++;
  }
  $('#work sup').textContent=String(count).padStart(2,'0');
});
const modal=$('dialog'), article=$('article');
let source, returnURL, openedHere=false;
function display(c){
  if(!modal.open) source=document.activeElement;
  const n=cases.indexOf(c), next=cases[(n+1)%cases.length];
  $('.case-bar span').textContent='项目 0'+(n+1)+'  /  05';
  article.innerHTML=`<h2 id="case-title">${c.title}</h2>
    <div class="meta">${c.type} · ${c.role} <span>/</span> ${c.date}</div>
    <p class="lead">${c.intro}</p>
    ${c.stats?`<div class="stats">${c.stats.map(([v,k])=>`<div><strong>${v}</strong>${k}</div>`).join('')}</div>`:''}
    ${c.id==='relapcode'?'<video controls playsinline preload="none" poster="./assets/editor.png" aria-label="建模、排错与数据提取演示，含内嵌中英文字幕"><source src="./assets/relapcode.mp4" type="video/mp4"><source src="./assets/relapcode.webm" type="video/webm"></video>':''}
    ${c.sections.map(([h,p],i)=>`<h3>${h}</h3><p>${p}</p>${i===0&&c.id==='pmi'?'<div class="schedule"><label for="delay">排期示例 · 设计延期 <output>1</output> 天</label><input type="range" id="delay" min="0" max="5" value="1"><div class="bars"><span>设计</span><i></i><span>接口</span><i></i><span>联调</span><i></i></div><p aria-live="polite"></p></div>':''}${i===1&&c.media?'<div class="gallery"></div>':''}`).join('')}
    ${c.links?`<div class="actions">${c.links.map(([name,url])=>`<a class="pill" href="${url}" target="_blank" rel="noopener">${name}${icon('arrow')}</a>`).join('')}</div>`:''}
    <a class="next" href="#${next.id}"><small>下一个项目</small><span>${next.title} ${icon('arrow')}</span></a>`;
  if(c.id==='pmi'){
    const slider=$('#delay');
    slider.oninput=()=>{
      const days=Number(slider.value),late=Math.max(0,days-2);
      $('.schedule output').textContent=days;
      $('.bars').style.setProperty('--delay',days);
      $('.bars').style.setProperty('--late',late);
      $('.schedule p').textContent=late?'设计已超出 2 天缓冲，联调顺延 '+late+' 天。':'接口仍需等待，2 天缓冲足够，联调按原计划开始。';
    };
    slider.oninput();
  }
  if(c.media){
    const gallery=$('.gallery');
    function show(i){
      const [src,label]=c.media[i];
      gallery.innerHTML=`<a href="./assets/${src}" target="_blank" rel="noopener" title="打开大图"><img alt="${label}" src="./assets/${src}"></a><div><button aria-label="上一张">←</button><small aria-live="polite">${i+1} / ${c.media.length}　${label}</small><button aria-label="下一张">→</button></div>`;
      gallery.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{show((i+(k?1:-1)+c.media.length)%c.media.length);gallery.querySelectorAll('button')[k].focus({preventScroll:true})});
    }
    show(0);
  }
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('.case-bar button').focus({preventScroll:true});
}
function sync(){
  const c=cases.find(c=>location.hash==='#'+c.id);
  if(c)display(c);
  else if(modal.open){
    modal.close();
    article.replaceChildren();
    source?.focus({preventScroll:true});
    openedHere=false;
  }
}
function closeCase(){
  if(openedHere)history.back();
  else {history.replaceState(null,'',returnURL||'#work');sync();$('#work').scrollIntoView()}
}
document.addEventListener('click',e=>{
  const c=cases.find(c=>'#'+c.id===e.target.closest('a')?.hash);
  if(!c||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(!modal.open){returnURL=location.href;openedHere=true;history.pushState(null,'','#'+c.id)}
  else history.replaceState(null,'','#'+c.id);
  display(c);
});
$('.case-bar button').onclick=closeCase;
modal.oncancel=e=>{e.preventDefault();closeCase()};
modal.onclick=e=>{if(e.target===modal){
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCase();
}};
window.addEventListener('hashchange',sync);
sync();
const nav=$('#nav'),menu=$('.menu');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function active(){
  const current=[...nav.children].filter(a=>$(a.hash).getBoundingClientRect().top<=145).pop();
  for(const a of nav.children)a.classList.toggle('active',a===current);
}
window.addEventListener('scroll',active,{passive:true});active();
$('#copy').onclick=async()=>{
  const node=$('.email a'), status=$('.email small');
  try{await navigator.clipboard.writeText(node.textContent);status.textContent='已复制邮箱'}
  catch{const range=document.createRange();range.selectNodeContents(node);window.getSelection().removeAllRanges();window.getSelection().addRange(range);status.textContent='邮箱已选中，请复制'}
  setTimeout(()=>status.textContent='',2500);
};
