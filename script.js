(function(){
  var intro=document.getElementById('intro');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function finish(){
    if(intro.classList.contains('done'))return;
    intro.classList.add('done');
    document.body.classList.remove('locked');
    window.scrollTo(0,0);
  }
  if(reduce){document.body.classList.remove('locked');return;}
  intro.addEventListener('pointermove',function(e){
    intro.style.setProperty('--mx',e.clientX+'px');
    intro.style.setProperty('--my',e.clientY+'px');
  });
  intro.addEventListener('click',finish);
  document.getElementById('skip').addEventListener('click',function(e){e.stopPropagation();finish();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Enter')finish();});
  setTimeout(finish,6200);
})();

/* Intro network: nodes drift, link up, and reach toward the cursor */
(function(){
  var c=document.getElementById('net'),intro=document.getElementById('intro');
  if(!c||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var x=c.getContext('2d'),W,H,P=[],m={x:-999,y:-999},t0=performance.now();
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;P=[];var n=Math.min(90,Math.floor(W*H/14000));for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});}
  size();addEventListener('resize',size);
  intro.addEventListener('pointermove',function(e){m.x=e.clientX;m.y=e.clientY;});
  (function f(){
    if(intro.classList.contains('done'))return;
    var a=Math.min(1,(performance.now()-t0)/1500)*.7;
    x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      x.fillStyle='rgba(240,215,154,'+a+')';x.beginPath();x.arc(p.x,p.y,1.6,0,6.3);x.fill();
      for(var j=i+1;j<P.length;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<140){x.strokeStyle='rgba(201,164,92,'+(1-d/140)*.35*a+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();}}
      var dm=Math.hypot(p.x-m.x,p.y-m.y);if(dm<170){x.strokeStyle='rgba(240,215,154,'+(1-dm/170)*.6*a+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke();}}
    requestAnimationFrame(f);
  })();
})();

/* Gallery touches: tilt, light, cursor, parallax, project previews, walk mode */
(function(){
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Add screenshot URLs here (or upload them and paste the links) to replace the placeholder previews */
  var SHOTS={'rag-app':'','ai-agents':'','Multimodal-Misinformation-Detector-Agent':'','grocery_store':''};
  document.querySelectorAll('.matte').forEach(function(m){
    var d=document.createElement('div');d.className='shot';d.innerHTML='<i></i><i></i><i></i>';
    var u=SHOTS[m.closest('.frame').getAttribute('href').split('/').pop()];
    if(u){d.classList.add('has-img');d.style.backgroundImage='url('+u+')';}
    m.insertBefore(d,m.firstChild);
  });
  if(fine&&!reduce){
    document.querySelectorAll('.piece').forEach(function(p){
      var f=p.querySelector('.frame'),mt=p.querySelector('.matte');
      p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        f.style.setProperty('--rx',((.5-y)*8)+'deg');f.style.setProperty('--ry',((x-.5)*10)+'deg');
        mt.style.setProperty('--gx',x*100+'%');mt.style.setProperty('--gy',y*100+'%');p.style.setProperty('--lx',x*100+'%');});
      p.addEventListener('pointerleave',function(){f.style.setProperty('--rx','0deg');f.style.setProperty('--ry','0deg');});
    });
    var hero=document.querySelector('.hero');
    addEventListener('pointermove',function(e){hero.style.setProperty('--px',(50+(e.clientX/innerWidth-.5)*30)+'%');hero.style.setProperty('--py',(e.clientY/innerHeight*35)+'%');});
    var cur=document.getElementById('cur'),ring=document.getElementById('ring'),tx=0,ty=0,rx=0,ry=0,seen=false;
    document.documentElement.classList.add('has-cur');
    addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cur.style.transform='translate('+tx+'px,'+ty+'px)';
      if(!seen){seen=true;cur.style.opacity=1;ring.style.opacity=1;rx=tx;ry=ty;}
      ring.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button,.frame,input')));});
    (function l(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(l);})();
  }
  var wall=document.querySelector('.wall'),wb=document.getElementById('walkbtn');
  wb.addEventListener('click',function(){var on=wall.classList.toggle('walk');wb.setAttribute('aria-pressed',on);wb.textContent=on?'Back to the wall':'Walk the hall';wall.scrollLeft=0;});
  wall.addEventListener('wheel',function(e){
    if(!wall.classList.contains('walk')||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
    var max=wall.scrollWidth-wall.clientWidth;
    if((e.deltaY>0&&wall.scrollLeft<max-1)||(e.deltaY<0&&wall.scrollLeft>1)){wall.scrollLeft+=e.deltaY;e.preventDefault();}
  },{passive:false});
})();
