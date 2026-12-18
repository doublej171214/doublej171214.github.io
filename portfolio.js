const $ = s => document.querySelector(s);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const cases = [
  {
    id:'relapcode', filter:'industry', title:'RELAPCODE · 核工程仿真智能体',
    showcase:['产品演示','总决赛现场','路演 PPT','商业计划书'],
    role:'产品负责人', date:'2025.08 — 至今', type:'创业项目',
    summary:'让工程师用自然语言建模、排错和绘图，累计服务 4,000+ 名用户。项目入围中荟·全球 AI 造物大赛深圳线下总决赛。',
    cover:`<img class="relap-logo" src="./assets/relap-logo.png" alt=""><div class="window"><img src="./assets/editor.png" alt=""></div><div class="chart"><img src="./assets/plot.png" alt=""></div>`,
    intro:'RELAP5 用一行行数字和编码描述工程模型。新用户很难看懂，熟练用户也要在手册、输入文件和报错日志之间来回切换。一次小改动，常常要反复试跑。',
    stats:[['4,000+','累计用户'],['60 / 60','分级排错测试跑通'],['83.3%','与参考卡一致']],
    sections:[
      ['从解释输入卡到执行任务','我在辅导热工流体方向学生时收集问题，又联合 3 所高校课题组做问卷验证。第一版能解释输入卡，但用户看完解释，仍要自己改参数、运行和查错。于是我把下一版的目标改为让用户在同一工作区完成一次仿真。'],
      ['把工程师留在关键步骤','我负责产品设计和核心开发。起初，建模、排错和问答各由一个子智能体负责。后来我把它们改成一套执行框架里的工具和技能，让同一任务可以连续查手册、改文件、调用程序、检查结果。用户能回看规则出处和修改位置。'],
      ['跑通之后，再比对答案','我把测试拆成两道关。在 60 道分级排错题中，程序全部运行成功，但只有 83.3% 与参考卡一致。把两项结果分开看，才能发现程序接受了修改、模型含义却可能变化的情况。另一组消融实验中，引入结构化建模规则后，平均建模耗时下降 43.4%。'],
      ['从线上试用到交付','团队提供 Web 版和客户端，向部分高校课题组交付客户端，并完成个人用户付费验证。研究院用户进一步提出了本地部署需求。'],
      ['在深圳总决赛讲清楚一次仿真','2026 年 12 月，我代表团队参加中荟·全球 AI 造物大赛深圳线下总决赛。我在台上从工程师的一次仿真任务讲起，演示如何查手册、建模、排错和看曲线，再用对照测试说明领域规则怎样影响任务完成率和建模时间。']
    ],
    media:[['relap-home.webp','RELAPCODE 产品首页与工程工作区'],['editor.png','自动排错时，输入卡与运行结果并排显示'],['plot.png','提取时序数据，比较不同变量的变化']],
    links:[['访问产品','https://www.relapcode.cn/'],['查看 V2 仓库','https://github.com/doublej171214/relapcode_V2']]
  },
  {
    id:'translate',filter:'medical',title:'翻译通 · 医疗文件翻译助手',
    role:'项目负责人',date:'2026.11 — 2026.12',type:'企业项目',
    summary:'保留图表版式，逐页核对数字和术语，支持 6 种目标语言。扫描件翻译在项目测试中达到开源 SOTA 水平。',
    cover:`<div class="cover-brand"><span class="translate-mark">文<sub>A</sub></span>翻译通</div><div class="paper left-paper"></div><div class="paper right-paper"></div><span class="swap">⇄</span>`,
    intro:'医疗审评文件往往有上百页。校对人员既要确认专业术语和数字，又要逐个找回错位的图表、手写编号和漏译段落。我负责 PDF 翻译模块的选型、开发和验收。',
    stats:[['132 页','基准审评报告'],['11.5 秒','多语种评测平均每页'],['6 种','目标语言']],
    sections:[
      ['先区分两种文档','我用一份 132 页的欧盟药品审评报告比较开源引擎，为可提取文字的 PDF 选用 BabelDOC。针对扫描件，我另设验收要求，让印刷文字得到翻译，同时保留表格线、签名、印章和手写内容。'],
      ['扫描件为什么要留住原图','只改有把握的文字，换一批版式就容易漏译。重建整页，又可能丢掉表格线和手写标记。经过多轮试验，我转向在原图上定位印刷文字、补齐背景，再按原位置排入译文。扫描件翻译在项目测试中达到开源 SOTA 水平。下方的扫描表格可以对照看勾选框和线条。'],
      ['只重译出错的段落','我把客户反馈转换成段落和页面两层检查，核对术语、数字与漏译。只对命中问题的片段重译，其他译文从缓存取回复排。基准文件修正后的逐页出稿准确率相较 BabelDOC 提升 13%。'],
      ['验收与泛化','另选法、意、日、韩 4 种语言的 12 份文件，共 135 页，由独立模型逐页评审，质量均分 89.7。翻译服务已接入系统，在测试环境通过客户验收。']
    ],
    media:[['charts.webp','图表对照 · 年报饼图、表头与对应行'],['scan.webp','扫描表格 · 对照印刷文字与勾选框'],['formula.webp','数学讲义 · 保留公式与纸张背景的测试样例'],['queue.webp','翻译结果 · 支持下载、预览与原译文对照']]
  },
  {
    id:'companyos',filter:'team',title:'CompanyOS · 人机协作研发平台',
    role:'项目负责人',date:'2026.10 — 至今',type:'灵枢智脉',
    showcase:['产品演示','意识点映射'],
    summary:'从一次拖了三个月的验收出发，把会议、需求文档和开发记录放在一起，找出团队和客户理解不同的地方。',
    cover:`<img class="moyag-banner" src="./assets/moyag.webp" alt=""><img class="moyag-workspace" src="./assets/companyos-poster.webp" alt="">`,
    intro:'代码写得更快了，项目为什么还在延期？我和 CTO 一起复盘了一个排班系统。需求分析用了约 2 周，设计 1 周，开发和单元测试 7 周，基本符合计划。客户开始试用后，团队每周改一轮，三个月里累计处理了上百个小问题，验收仍未结束。',
    stats:[['约 10 周','需求、设计与开发'],['约 3 个月','试用与反复修改'],['100+','试用期间反馈的问题']],
    sections:[
      ['交付复盘 · 一周只能确认一次','我把会议记录、聊天和需求文档放在一起，发现同一条业务规则往往有几种说法。日常对接人未必能拍板，真正熟悉业务的客户负责人每月只有约 1 小时参与。团队沿着错误的理解开发一周，才可能在下一轮试用时发现问题。'],
      ['为什么要画“意识点”','我把成员从讨论和执行中表现出的理解画成一个点。点落在产品需求文档（PRD）的范围外，说明团队需要先统一理解。如果所有人都按文档做了，客户却仍不认可，就要回头检查文档漏掉了什么。上方的 26 步演示把这两种情况放在同一张图里。'],
      ['从客户原话追到受影响的任务','我调研了 9 款产品，撰写 PRD 并制作交互原型。以排班为例，一条夜班后的休息规则可以追溯到具体会议。客户改变要求时，项目经理能沿着需求条目找到受影响的任务，先和相关成员确认，再决定哪些工作需要重做。'],
      ['把确认环节放进研发流程','我负责项目设计和核心开发，将项目、模块、任务与代码仓库、工作区和 Agent 会话关联起来。项目知识库彼此隔离，研发流程设有 3 个人工审批节点。试点项目已经能创建任务、调用 Agent 执行并回写进展。跨项目的返工率与交付周期还需要更多样本验证。']
    ]
  },
  {
    id:'storage',filter:'industry',title:'储能电站运维智能体',
    logo:'./assets/xiqing-energy.png',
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
    media:[
      ['sensor.jpeg','温度传感器','从 150 个通道中筛出 15 个候选，再核对单个通道与参考曲线的偏差。'],
      ['voltage.webp','电压传感器','将相邻单体的采样时刻对齐后，两条曲线在参考均值两侧持续偏离了 180 秒。'],
      ['communication.webp','通信异常','同一时刻有 5 个单体的电压同时降到 0 V，触发通信异常标注规则。'],
      ['charge.webp','充放电状态','2,851 个有效采样中，充电占 23.71%，放电占 37.74%。两者都没有达到 60%，所以整个窗口标记为静置。'],
      ['soc.webp','荷电状态','1,009 个有效采样中有 149 个落在 70%–75% 区间。这个区间占比最高，成为该窗口的荷电状态标签。'],
      ['temperature.webp','温度分布','9,317 个温度样本中有 9,185 个落在 10–40 ℃，占 98.58%。分布图同时保留了少量高温样本。'],
      ['storage.png','团队技术路线','自动标注提供统一的数据基础，团队在此之上研究温升、寿命、数据增强与调度。']
    ]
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
  <div class="cover ${c.id}" aria-hidden="true">${c.cover}${c.logo?`<img class="cover-logo" src="${c.logo}" alt="">`:''}</div>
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
const slideTitles = ['RELAPCODE 路演展示','仿真需求与工程成本','智能问答与引用溯源','自然语言建模','运行与调试','数据可视化','对照评测','领域知识与 Harness 编排','商业模式','项目规划','团队介绍','RELAPCODE'];
function buildShowcase(c){
  const demo=c.id==='companyos';
  const title=demo?'项目大脑与排班系统演示':'RELAPCODE 产品演示';
  const plan='./assets/RELAPCODE-business-plan.pdf';
  const chapters=[['执行摘要',5],['项目背景',10],['产品与服务',15],['市场分析',33],['市场推广',45],['公司战略',57],['财务分析',65],['风险分析',82]];
  const parent=$('.showcase');
  const photos=[['finals','中荟·全球 AI 造物大赛深圳线下总决赛现场'],['speaker','易俊杰在总决赛路演'],['stage','讲解 RELAPCODE 的工程应用']];
  parent.innerHTML=`
    <div class="switcher" role="group" aria-label="项目展示">
      ${c.showcase.map((s,i)=>`<button aria-pressed="${!i}">${s}</button>`).join('')}
      ${demo?`<a class="out" href="https://moyag-companyos.vercel.app/" target="_blank" rel="noopener noreferrer">交互原型 ${icon('arrow')}</a>`:''}
    </div>
    <div class="pane">
      <video controls playsinline preload="none" poster="./assets/${c.id}-poster.webp" aria-label="${title}">
        <source src="./assets/${c.id}.mp4" type="video/mp4">
        <source src="./assets/${c.id}.webm" type="video/webm">
      </video>
      <div class="movie-caption"><span>${demo?'从排班系统的验收复盘，到逐条追踪需求变更':'从手册溯源、输入卡建模，到自动排错和数据提取'}</span><time>${demo?'05:29':'02:21'}</time></div>
    </div>
    ${demo?`<div class="pane mapping" hidden>
      <div class="movie-caption"><span>26 步交互讲解 · 点击画面推进</span><a class="out" href="./alignment.html?v=2" target="_blank" rel="noopener">独立打开 ${icon('arrow')}</a></div>
      <iframe title="意识点与 PRD 的意图对齐演示" src="./alignment.html?v=2" loading="lazy"></iframe>
      <small>图中距离、覆盖率与迭代次数为模型示意。</small>
    </div>`:`<div class="pane" hidden>
      <div class="finals">
        ${photos.map(([src,label])=>`<a href="./assets/${src}.webp" title="查看原图" target="_blank" rel="noopener"><img loading="lazy" src="./assets/${src}.webp" alt="${label}"></a>`).join('')}
      </div>
      <div class="movie-caption"><span>中荟·全球 AI 造物大赛 · 深圳线下总决赛</span><time>2026.12</time></div>
    </div>
    <div class="pane" hidden>
      <div class="deck-viewer"></div>
      <a href="./assets/RELAPCODE-roadshow.pptx" class="out download-deck" download>下载公开版 PPT · 12 页 ${icon('download')}</a>
    </div>
    <div class="pane" hidden>
      <div class="plan">
        <a href="${plan}" target="_blank" rel="noopener"><img loading="lazy" src="./assets/plan-cover.jpg" alt="阅读 RELAPCODE 商业计划书"></a>
        <div>
          <h3>RELAPCODE 商业计划书</h3>
          <small>公开版 · PDF · 84 页</small>
          <div class="chapters">
            ${chapters.map(([name,page])=>`<a href="${plan}#page=${page}" target="_blank" rel="noopener">${name}<span>P.${page}</span></a>`).join('')}
          </div>
          <div class="actions"><a class="pill dark" href="${plan}" target="_blank" rel="noopener">在线阅读 ${icon('arrow')}</a><a class="out" download href="${plan}">下载 PDF ${icon('download')}</a></div>
        </div>
      </div>
      <p class="plan-note">定价、收入及融资数字为参赛时的方案与预测。</p>
    </div>`}
  `;
  const buttons=parent.querySelectorAll('.switcher button');
  const panes=parent.querySelectorAll('.pane');
  buttons.forEach((button,i)=>button.onclick=()=>{
    if(i)parent.querySelector('video').pause();
    buttons.forEach((b,k)=>{
      b.setAttribute('aria-pressed',i===k);
      panes[k].hidden=i!==k;
    });
  });
  if(demo){
    const frame=parent.querySelector('iframe');
    frame.onload=()=>{
      try{
        const deck=frame.contentDocument.querySelector('.deck');
        if(deck)new ResizeObserver(()=>{
          if(deck.offsetHeight)frame.style.height=deck.offsetHeight+2+'px';
        }).observe(deck);
      }catch{/* Local file previews use the default iframe height. */}
    };
  }else{
    buildGallery(parent.querySelector('.deck-viewer'),slideTitles.map((s,i)=>['roadshow/'+(i+1)+'.jpg',s]),true);
  }
}

function buildGallery(gallery,items,withIndex=false){
  gallery.classList.add('gallery');
  gallery.innerHTML=`
    <a target="_blank" rel="noopener" title="打开大图"><img loading="lazy" alt=""></a>
    <div class="pager"><button aria-label="上一张">←</button><small aria-live="polite"></small><button aria-label="下一张">→</button></div>
    ${withIndex?`<div class="thumbs">${items.map(([src,label])=>`<button aria-label="${label}" title="${label}"><img loading="lazy" alt="" src="./assets/${src}"></button>`).join('')}</div>`:''}
    ${items[0][2]?'<p class="reading" aria-live="polite"></p>':''}`;
  const anchor=gallery.querySelector('a');
  const img=anchor.querySelector('img');
  const thumbs=gallery.querySelectorAll('.thumbs button');
  let current=0;
  function show(i){
    current=(i+items.length)%items.length;
    const [src,label,explanation]=items[current];
    img.alt=label;
    anchor.href=img.src='./assets/'+src;
    gallery.querySelector('small').textContent=(current+1)+' / '+items.length+'　'+label;
    if(explanation)gallery.querySelector('.reading').textContent=explanation;
    thumbs.forEach((btn,n)=>btn.setAttribute('aria-pressed',n===current));
    const active=thumbs[current];
    if(active){
      const strip=active.parentElement;
      strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
    }
  }
  gallery.querySelectorAll('.pager button').forEach((b,k)=>b.onclick=()=>show(current+(k?1:-1)));
  thumbs.forEach((b,i)=>b.onclick=()=>show(i));
  gallery.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      show(current+(e.key==='ArrowRight'?1:-1));
      if(e.target.closest('.thumbs'))thumbs[current].focus({preventScroll:true});
    }
  };
  show(0);
}

function pmiFigure(name,caption,width,height){
  const src='./assets/pmi-'+name+'.png';
  return `<figure class="pmi-figure">
    <a href="${src}" target="_blank" rel="noopener" title="打开大图"><img src="${src}" width="${width}" height="${height}" alt="${caption}"></a>
    <figcaption>${caption}</figcaption>
  </figure>`;
}

function display(c){
  if(!modal.open) source=document.activeElement;
  const n=cases.indexOf(c), next=cases[(n+1)%cases.length];
  $('.case-bar span').textContent='项目 0'+(n+1)+'  /  05';
  article.innerHTML=`<div class="case-heading">
      <div><h2 id="case-title">${c.title}</h2>
        <div class="meta">${c.type} · ${c.role} <span>/</span> <time>${c.date}</time></div>
      </div>
      ${c.logo?`<img class="case-logo" src="${c.logo}" alt="西清能源 · SYLTSING ENERGY TECH">`:''}
    </div>
    <p class="lead">${c.intro}</p>
    ${c.id==='pmi'?pmiFigure('guide','PMi Copilot 使用指南 · 飞书文档',661,297):''}
    ${c.stats?`<div class="stats">${c.stats.map(([v,k])=>`<div><strong>${v}</strong>${k}</div>`).join('')}</div>`:''}
    ${c.showcase?'<div class="showcase"></div>':''}
    ${c.sections.map(([h,p],i)=>`
      <h3>${h}</h3><p>${p}</p>
      ${i===0&&c.id==='pmi'?`<div class="schedule">
        <label for="delay">排期示例 · 设计延期 <output>1</output> 天</label>
        <input type="range" id="delay" min="0" max="5" value="1">
        <div class="bars"><span>设计</span><i></i><span>接口</span><i></i><span>联调</span><i></i></div>
        <p aria-live="polite"></p>
      </div>`:''}
      ${i===1&&c.id==='pmi'?`<div class="pmi-pair">
        ${pmiFigure('report','飞书任务风险日报（已脱敏）',309,375)}
        ${pmiFigure('flow','PMi Copilot 工作流程图',317,375)}
      </div>`:''}
      ${i===1&&c.media?'<div class="gallery evidence"></div>':''}`).join('')}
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
  if(c.showcase)buildShowcase(c);
  if(c.media)buildGallery($('.evidence'),c.media,c.id==='storage');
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
