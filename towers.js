/* BRT GROUP — technical tower drawings (shared by index.html and network.html) */
(function(){
const S='#dfe8e3',A='#c8ef65',M='#7f968d';
function lattice(cx,base,top,wb,wt,h,legs){
  // tapered lattice with X bracing
  const n=Math.round(h/22);let s='';const lx=t=>cx-(wb+(wt-wb)*t)/2,rx=t=>cx+(wb+(wt-wb)*t)/2,y=t=>base-(base-top)*t;
  s+=`<path d="M${lx(0)} ${base}L${lx(1)} ${top}M${rx(0)} ${base}L${rx(1)} ${top}" stroke="${S}" stroke-width="1.6"/>`;
  if(legs===4)s+=`<path d="M${cx-wb*.18} ${base}L${cx-wt*.18} ${top}M${cx+wb*.18} ${base}L${cx+wt*.18} ${top}" stroke="${M}" stroke-width="1"/>`;
  else s+=`<path d="M${cx} ${base}L${cx} ${top}" stroke="${M}" stroke-width="1"/>`;
  for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n;s+=`<path d="M${lx(t0)} ${y(t0)}L${rx(t1)} ${y(t1)}M${rx(t0)} ${y(t0)}L${lx(t1)} ${y(t1)}M${lx(t1)} ${y(t1)}L${rx(t1)} ${y(t1)}" stroke="${S}" stroke-width=".7" opacity=".85"/>`}
  return s;
}
function sectors(cx,y,w){return `<rect x="${cx-w/2-7}" y="${y}" width="5" height="16" fill="${A}"/><rect x="${cx-2.5}" y="${y}" width="5" height="16" fill="${A}"/><rect x="${cx+w/2+2}" y="${y}" width="5" height="16" fill="${A}"/><path d="M${cx-w/2-10} ${y+18}H${cx+w/2+10}" stroke="${S}" stroke-width="1.4"/>`}
function dish(x,y,dir){const d=dir*1;return `<path d="M${x} ${y-7}Q${x+8*d} ${y} ${x} ${y+7}Z" fill="${S}"/><path d="M${x} ${y}H${x-4*d}" stroke="${S}"/>`}
function dim(x,top,base,label){return `<g stroke="${M}" stroke-width=".8"><path d="M${x} ${top}V${base}M${x-4} ${top}H${x+4}M${x-4} ${base}H${x+4}"/></g><text x="${x+6}" y="${(top+base)/2}" fill="${M}" font-size="9" font-family="DM Sans,sans-serif" transform="rotate(-90 ${x+6} ${(top+base)/2})" text-anchor="middle">${label}</text>`}
const ground=`<path d="M10 270H190" stroke="${M}" stroke-width="1"/><path d="M10 270l6 6M24 270l6 6M38 270l6 6M52 270l6 6M66 270l6 6M80 270l6 6M94 270l6 6M108 270l6 6M122 270l6 6M136 270l6 6M150 270l6 6M164 270l6 6M178 270l6 6" stroke="${M}" stroke-width=".6" opacity=".6"/>`;
const T={
 lattice3:()=>ground+lattice(100,270,40,64,12,230,3)+sectors(100,34,26)+dish(88,90,-1)+dish(112,120,1)+`<path d="M100 40V22" stroke="${S}"/><circle cx="100" cy="20" r="2.5" fill="#ff5a4e"/>`+dim(170,20,270,'up to 60 m'),
 lattice4:()=>ground+lattice(100,270,30,96,20,240,4)+sectors(100,24,34)+dish(84,80,-1)+dish(116,80,1)+dish(112,130,1)+`<path d="M100 30V14" stroke="${S}"/><circle cx="100" cy="12" r="2.5" fill="#ff5a4e"/>`+dim(176,12,270,'up to 100 m'),
 guyed:()=>{let s=ground+lattice(100,270,30,10,10,240,3);[[90,40],[150,22],[210,8]].forEach(([y,o])=>{s+=`<path d="M100 ${y}L${30-o/3} 270M100 ${y}L${170+o/3} 270" stroke="${M}" stroke-width=".7"/>`});return s+`<rect x="24" y="266" width="8" height="5" fill="${S}"/><rect x="168" y="266" width="8" height="5" fill="${S}"/>`+sectors(100,24,22)+`<circle cx="100" cy="20" r="2.5" fill="#ff5a4e"/>`+dim(186,20,270,'up to 300 m')},
 monopole:()=>ground+`<path d="M94 270L97.5 50H102.5L106 270Z" fill="none" stroke="${S}" stroke-width="1.4"/><path d="M90 270H110" stroke="${S}" stroke-width="2"/>`+[110,170,230].map(y=>`<path d="M${95.2+ (270-y)/270*1} ${y}H${104.8-(270-y)/270*1}" stroke="${M}" stroke-width=".7"/>`).join('')+sectors(100,40,28)+`<path d="M78 58H122" stroke="${S}" stroke-width="1.4"/>`+dish(96,100,-1)+`<circle cx="100" cy="36" r="2.5" fill="#ff5a4e"/>`+dim(160,36,270,'25–45 m'),
 rooftop:()=>{let s=ground+`<rect x="40" y="150" width="120" height="120" fill="none" stroke="${S}" stroke-width="1.4"/>`;for(let r=0;r<5;r++)for(let c=0;c<6;c++)s+=`<rect x="${50+c*18}" y="${160+r*22}" width="10" height="12" fill="none" stroke="${M}" stroke-width=".6"/>`;
  s+=lattice(100,150,70,30,10,80,3)+`<path d="M58 150V96M142 150V100" stroke="${S}" stroke-width="1.4"/><rect x="55" y="98" width="6" height="18" fill="${A}"/><rect x="139" y="102" width="6" height="18" fill="${A}"/>`+sectors(100,64,18)+dish(88,104,-1)+dim(176,64,270,'building + 6–15 m');return s},
 monopine:()=>{let s=ground+`<path d="M95 270L98 40H102L105 270Z" fill="none" stroke="${S}" stroke-width="1.4"/>`;for(let i=0;i<13;i++){const y=60+i*14,w=12+i*4.2;s+=`<path d="M100 ${y}L${100-w} ${y+12}M100 ${y}L${100+w} ${y+12}" stroke="${A}" stroke-width="1.1" opacity=".85"/>`;}
  return s+`<rect x="88" y="44" width="4" height="13" fill="${A}"/><rect x="108" y="44" width="4" height="13" fill="${A}"/><path d="M100 40V28" stroke="${S}"/>`+dim(170,28,270,'20–40 m')}
};
window.towerSVG=function(type,label){return `<svg viewBox="0 0 200 290" role="img" aria-label="${label||type} tower drawing" style="width:100%;height:auto;display:block"><defs><pattern id="g-${type}" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#ffffff" stroke-opacity=".05"/></pattern></defs><rect width="200" height="290" fill="url(#g-${type})"/>${T[type]()}</svg>`};
window.TOWERS=[
 {id:'lattice3',name:'Self-supporting lattice (3-leg)',d:'The workhorse of mobile networks: triangular steel lattice, no guy wires, carries sectors and microwave dishes.'},
 {id:'lattice4',name:'Self-supporting lattice (4-leg)',d:'Square heavy-duty tower for high antenna loads, multiple operators and large microwave dishes.'},
 {id:'guyed',name:'Guyed mast',d:'Slim lattice mast held by tensioned guy wires — the most economical way to reach great heights.'},
 {id:'monopole',name:'Monopole',d:'Single tapered steel pole with a small footprint, ideal for towns, roadsides and compounds.'},
 {id:'rooftop',name:'Rooftop tower & poles',d:'Short lattice tower or wall-mounted poles on existing buildings for city coverage.'},
 {id:'monopine',name:'Camouflage monopine',d:'Monopole disguised as a tree, for sites where the tower must blend into the landscape.'}
];
})();
