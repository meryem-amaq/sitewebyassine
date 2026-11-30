'use strict';
// Concept layouts illustrate furniture shapes only; they are not measured plans.
function createConceptPlan(photo) {
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 300 220');svg.setAttribute('role','img');
  svg.setAttribute('aria-label',t('Implantation indicative · sans échelle'));svg.classList.add('concept-plan');
  const title=document.createElementNS(ns,'title');title.textContent=t('Croquis de principe');svg.append(title);
  const fill=photo.swatches[0].color, accent=photo.swatches[photo.swatches.length-1].color;
  function shape(tag,attrs){const e=document.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))e.setAttribute(key,String(value));svg.append(e);return e;}
  function rect(x,y,w,h,color=fill,r=4){return shape('rect',{x,y,width:w,height:h,rx:r,fill:color,stroke:'#756452','stroke-width':1.3});}
  function circle(x,y,r,color=fill){return shape('circle',{cx:x,cy:y,r,fill:color,stroke:'#756452','stroke-width':1.3});}
  rect(8,8,284,204,'#EAE1D3',0);
  for(let x=16;x<291;x+=18)shape('path',{d:`M${x} 9 V211`,stroke:'#D9CABB','stroke-width':.8});
  rect(26,26,246,168,'#F0E8DC',0);
  if(photo.category==='chambre'){
    rect(53,54,142,131,'#D4C2A8',11);rect(61,41,126,25,accent,8);
    rect(64,64,120,112,fill,10);rect(72,70,45,23,'#F5EEE3',7);rect(131,70,45,23,'#F5EEE3',7);
    rect(64,112,120,53,'#D8C8B1',4);rect(30,49,25,30,accent,2);circle(42,63,7,'#E9D9B8');
    if(photo.reference==='CI-CH-01'){rect(228,44,23,116,fill,1);circle(212,103,17,accent);rect(228,33,23,8,'#BFAE93',2);}
    else{rect(195,49,25,30,accent,2);circle(207,63,7,'#E9D9B8');}
  }else if(photo.category==='salon'){
    rect(51,55,180,122,'#D0BEA5',8);
    const id=Number(photo.reference.slice(-2));
    rect(53,39,182,50,fill,16);for(let x=67;x<230;x+=42)rect(x,45,36,37,fill,9);
    if([4,6,8,10,11,12,13,14,15].includes(id))rect(191,70,44,100,fill,14);
    if(id===6)rect(53,70,44,100,fill,14);
    circle(136,121,28,'#C5AE90');circle(136,121,7,accent);
    if([1,7,9,14].includes(id)){rect(51,137,45,41,fill,15);}
    rect(76,188,148,8,accent,0);
  }else if(photo.category==='repas'){
    rect(98,52,102,116,accent,44);
    for(const x of [69,210])for(const y of [65,106,147])rect(x,y,23,28,fill,9);
    circle(148,108,16,'#E8DECC');rect(47,29,199,13,accent,2);
  }else{
    const id=Number(photo.reference.slice(-2));
    if([5,6,7].includes(id)){
      rect(45,62,214,106,'#D7C9B5',0);rect(102,75,112,62,'#514A41',1);
      rect(39,165,225,21,accent,3);rect(45,42,29,120,accent,0);
      for(const y of [50,75,100,125,150])rect(48,y,23,3,'#DCCAAB',0);
      for(let x=227;x<260;x+=6)rect(x,45,2,115,accent,0);
    }else if(id>=8){
      rect(62,156,177,23,accent,2);
      if(id===8){for(const [x,y,rad] of [[113,65,31],[177,70,29],[87,108,24],[142,116,29],[200,120,25]])circle(x,y,rad,'#C2B8A6');}
      else rect(99,35,100,116,'#C2B8A6',48);
    }else{
      rect(46,35,38,150,accent,1);for(const y of [65,100,135])shape('path',{d:`M47 ${y} H83`,stroke:'#D9C5A7'});
      rect(216,35,34,150,accent,1);rect(124,35,68,12,accent,1);
      if(id===2||id===3){rect(217,39,26,140,'#C2B8A6',1);circle(184,150,15,fill);}
      else{rect(94,156,75,18,fill,3);circle(121,135,12,accent);}
    }
  }
  shape('path',{d:'M27 195 H69 M231 195 H272 M27 26 H272',fill:'none',stroke:'#594C3F','stroke-width':3});
  return svg;
}
