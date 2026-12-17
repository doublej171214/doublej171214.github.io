// A tubular trefoil with a denser core and a fine halo of scattered particles.
(() => {
  const canvas = document.querySelector('#field');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const control = document.querySelector('#motion');
  const {sin,cos,PI,hypot}=Math, tau=2*PI;
  let seed=370;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const small=matchMedia('(max-width:740px)').matches;
  const count=small?330:505, rings=small?96:142;
  const points=[];
  for(let i=0;i<count;i++){
    const u=tau*i/count, A=2+.93*cos(3*u), B=-2.79*sin(3*u);
    const x=A*cos(2*u), y=A*sin(2*u), z=1.28*sin(3*u);
    const dx=B*cos(2*u)-2*y,dy=B*sin(2*u)+2*x,dz=3.84*cos(3*u);
    const a=hypot(dx,dy),b=hypot(a,dz);
    const radius=.73+.12*sin(3*u+.7);
    for(let j=0;j<rings;j++){
      const v=tau*j/rings+u*1.5;
      const dust=rand()<.115;
      const r=radius*(1+(dust?2.4*rand()**3:(rand()-.5)*.052));
      const s=r*sin(v),c=r*cos(v);
      points.push(x-c*dy/a-s*dz*dx/(a*b), y+c*dx/a-s*dz*dy/(a*b), z+s*a/b,
        (dust?.42:.62)+rand()*.57, dust?0:rand()<.006?2:1);
    }
  }
  const cloud=new Float32Array(points);
  let w,h,scale,angle=.22,tilt=.73,drag=null,visible=true,frame=0,last=0;
  let playing=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  function draw(){
    ctx.clearRect(0,0,w,h);
    ctx.save();
    ctx.translate(w*.5,h*.49);
    ctx.scale(scale,scale);
    const ca=cos(angle),sa=sin(angle),ct=cos(tilt),st=sin(tilt);
    const dot=(x,y,r,color)=>{
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
    };
    const orbit=(start,end)=>{
      ctx.beginPath();ctx.ellipse(0,0,4.41,1.57,-.405,start,end);
      ctx.lineWidth=.009;ctx.strokeStyle='#fa6a2b';ctx.stroke();
    };
    function marker(x,y){
      ctx.strokeStyle='#93938b';ctx.lineWidth=.01;ctx.beginPath();
      ctx.moveTo(x-.07,y);ctx.lineTo(x+.07,y);ctx.moveTo(x,y-.07);ctx.lineTo(x,y+.07);ctx.stroke();
    }
    marker(-4,-2.83);marker(4,-2.83);marker(-4,2.83);
    orbit(PI,tau);
    ctx.rotate(-.31);
    ctx.scale(.958,.91);
    const colors=['rgba(31,33,30,.34)','rgba(21,22,20,.74)','#ff5817'];
    for(let pass=0;pass<3;pass++){
      ctx.fillStyle=colors[pass];
      for(let i=0;i<cloud.length;i+=5){
        if(cloud[i+4]!==pass)continue;
        const x=cloud[i]*ca-cloud[i+1]*sa;
        const y=cloud[i+1]*ca+cloud[i]*sa;
        const depth=y*st+cloud[i+2]*ct;
        const size=(pass===2?.036:.0215)*cloud[i+3]*(1+.14*depth)*(small?1.3:1);
        ctx.fillRect(x-size/2,(y*ct-cloud[i+2]*st)-size/2,size,size);
      }
    }
    ctx.scale(1/.958,1/.91);
    ctx.rotate(.31);
    orbit(0,PI);
    ctx.rotate(-.405);
    for(const [u,r] of [[.38,.096],[2.63,.065],[4.02,.05]]){
      dot(4.41*cos(u),1.57*sin(u),r,'#ff5c20');
    }
    ctx.restore();
  }
  function resize(){
    const ratio=Math.min(2.5,Math.max(2,devicePixelRatio));
    canvas.width=w=Math.round(canvas.clientWidth*ratio);
    canvas.height=h=Math.round(canvas.clientHeight*ratio);
    scale=Math.min(w/9.16,h/7.43);
    draw();
  }
  function tick(now){
    if(!playing||!visible||document.hidden||drag){frame=0;last=0;return}
    if(now-last>=48){
      angle+=last?Math.min(80,now-last)*.000075:0;
      last=now;draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function start(){if(!frame&&playing&&visible) frame=requestAnimationFrame(tick)}
  function update(){
    const label=playing?'暂停旋转':'开始旋转';
    control.setAttribute('aria-label',label);control.title=label;
    control.querySelector('path').setAttribute('d',playing?'M7 5v10m6-10v10':'M6 4v12l9-6z');
    start();
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    drag=[e.clientX,e.clientY,angle,tilt];
  };
  canvas.onpointermove=e=>{
    if(!drag)return;
    angle=drag[2]+(e.clientX-drag[0])*.008;
    tilt=drag[3]+(e.clientY-drag[1])*.009;
    draw();
  };
  canvas.onlostpointercapture=()=>{drag=null;start()};
  control.onclick=()=>{playing=!playing;update()};
  document.addEventListener('visibilitychange',start);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();update();
})();
