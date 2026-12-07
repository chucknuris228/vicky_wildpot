/* Pottery wheel: drag left/right on the clay to shape the vessel while it spins. */
(function(){
var box=document.getElementById("wheel");if(!box)return;
var cv=box.querySelector("canvas"),ctx=cv.getContext("2d"),N=40,R=[],dpr=Math.min(devicePixelRatio||1,2),W,H,t0=performance.now(),drag=null,glaze=null,fired=false;
var CL=getComputedStyle(document.documentElement).getPropertyValue("--clay").trim()||"#b9582f";
function reset(){R=[];for(var i=0;i<N;i++){var y=i/(N-1);R.push(.17+.09*Math.sin(y*Math.PI*.95))}glaze=null;fired=false;draw()}
function size(){var r=box.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
function hex(c,a){c=c.replace("#","");if(c.length==3)c=c.split("").map(function(x){return x+x}).join("");var n=parseInt(c,16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
function geo(){var cx=W/2,top=H*.2,bot=H*.74,h=bot-top,s=Math.min(W,H)*.9;return{cx:cx,top:top,bot:bot,h:h,s:s}}
function draw(){
 var g=geo(),t=(performance.now()-t0)/1000;ctx.clearRect(0,0,W,H);
 // wheel head
 ctx.fillStyle="#d8c7ad";ctx.beginPath();ctx.ellipse(g.cx,g.bot+6,g.s*.38,g.s*.07,0,0,7);ctx.fill();
 ctx.fillStyle="#efe3cf";ctx.beginPath();ctx.ellipse(g.cx,g.bot,g.s*.38,g.s*.065,0,0,7);ctx.fill();
 ctx.strokeStyle="rgba(0,0,0,.08)";for(var k=0;k<6;k++){var a=t*3+k*1.05;ctx.beginPath();ctx.ellipse(g.cx,g.bot,g.s*.38*Math.abs(Math.cos(a))*.9+4,g.s*.06,0,0,7);ctx.stroke()}
 // vessel
 var pts=[];for(var i=0;i<N;i++){var y=g.bot-(i/(N-1))*g.h;pts.push([R[i]*g.s,y])}
 var base=glaze||CL;var grd=ctx.createLinearGradient(g.cx-g.s*.45,0,g.cx+g.s*.45,0);
 grd.addColorStop(0,hex(base,1));grd.addColorStop(.35,glaze?"rgba(255,255,255,.55)":hex(base,.75));grd.addColorStop(.5,hex(base,1));grd.addColorStop(1,"rgba(40,15,5,.9)");
 ctx.beginPath();ctx.moveTo(g.cx-pts[0][0],pts[0][1]);for(i=1;i<N;i++)ctx.lineTo(g.cx-pts[i][0],pts[i][1]);
 for(i=N-1;i>=0;i--)ctx.lineTo(g.cx+pts[i][0],pts[i][1]);ctx.closePath();ctx.fillStyle=grd;ctx.fill();
 ctx.fillStyle=base;ctx.fill();ctx.globalCompositeOperation="source-atop";ctx.fillStyle=grd;ctx.fill();
 // throwing rings that move as it spins
 if(!fired){ctx.strokeStyle="rgba(255,240,225,.22)";ctx.lineWidth=1.2;for(i=2;i<N-2;i+=2){var y=pts[i][1]+((t*14)%6);var r=pts[i][0];ctx.beginPath();ctx.ellipse(g.cx,y,r,r*.08,0,0,Math.PI);ctx.stroke()}}
 ctx.globalCompositeOperation="source-over";
 // rim
 var top=pts[N-1];ctx.fillStyle="rgba(30,10,4,.55)";ctx.beginPath();ctx.ellipse(g.cx,top[1],top[0],Math.max(3,top[0]*.18),0,0,7);ctx.fill();
 ctx.strokeStyle=hex(base,1);ctx.lineWidth=2;ctx.stroke();
 if(drag){ctx.fillStyle="rgba(34,20,14,.18)";ctx.beginPath();ctx.arc(drag.x,drag.y,22,0,7);ctx.fill()}
}
function loop(){draw();requestAnimationFrame(loop)}
function pos(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function shape(p){var g=geo();var fy=(g.bot-p.y)/g.h;if(fy<-.05||fy>1.05)return;var target=Math.min(.42,Math.max(.05,Math.abs(p.x-g.cx)/g.s));
 for(var i=0;i<N;i++){var d=i/(N-1)-fy,w=Math.exp(-d*d/.006);R[i]+=(target-R[i])*w*.35;R[i]=Math.min(.42,Math.max(.05,R[i]))}
 // keep the wall smooth
 for(var k=0;k<2;k++)for(i=1;i<N-1;i++)R[i]=(R[i-1]+R[i]*2+R[i+1])/4}
cv.addEventListener("pointerdown",function(e){if(fired)return;cv.setPointerCapture(e.pointerId);drag=pos(e);box.classList.add("used");shape(drag)});
cv.addEventListener("pointermove",function(e){if(!drag)return;drag=pos(e);shape(drag)});
["pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(){drag=null})});
var rb=document.getElementById("wReset");if(rb)rb.onclick=reset;
document.querySelectorAll(".glazes button").forEach(function(b){b.style.background=b.dataset.c;b.onclick=function(){glaze=b.dataset.c;fired=true;document.querySelectorAll(".glazes button").forEach(function(x){x.classList.toggle("on",x==b)})}});
addEventListener("resize",size);size();reset();loop();
})();
