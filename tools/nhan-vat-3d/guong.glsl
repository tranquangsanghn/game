// Ma Gương: 0 thân (áo choàng, mặt nạ, gương, mảnh vỡ) · 1 tay trái · 2 không có chân
const vec3 IN=vec3(.16,.13,.42),PU=vec3(.42,.2,.62),PO=vec3(.96,.95,.92),CY=vec3(.25,.95,1.),GO=vec3(.95,.7,.3);
#if PHAN==0
M map(vec3 p){vec3 a=vec3(abs(p.x),p.yz);
 float an=atan(p.x,p.z);float y=clamp((p.y-.25)/1.2,0.,1.);
 vec3 q=p-vec3(-.12*(1.-y)*(1.-y),0,-.25*(1.-y)*(1.-y));an=atan(q.x,q.z);
 float r=mix(.64,.23,pow(y,.75))+(1.-y)*.055*sin(an*8.+q.y*3.);
 float bot=.28+.13*sin(an*8.+1.2)+.06*sin(an*13.);
 float d=length(q.xz)-r;d=max(d,p.y-1.5);d=max(d,bot-p.y)*.55;d=max(d,-(length(q.xz)-r+.05)*.55);
 vec3 c=mix(CY*.7,mix(PU,IN,smoothstep(.45,1.1,p.y)),smoothstep(.2,.6,p.y));
 {float s=smoothstep(.025,.015,abs(p.y-bot-.1));c=mix(c,GO,s);}
 M m=M(d,c,.25);
 U(m,el(p-vec3(-.05,.75,-.08),vec3(.3,.5,.26)),vec3(.05,.05,.16),.1);
 // vai ao
 S(m,cap(a,vec3(.1,1.3,0),vec3(.32,1.2,0),.2,.17),IN,.25,.1);
 // mu trum
 vec3 h=p-vec3(0,1.68,0);
 {float o=el(h-vec3(0,.03,-.06),vec3(.47,.5,.46));o=smi(o,cap(h,vec3(0,.36,-.2),vec3(-.12,.66,-.55),.22,.03),.15);float cut=el(h-vec3(0,-.04,.36),vec3(.36,.42,.42));o=-smi(-o,cut,.05);vec3 hc=IN;float rim=cut;hc=mix(hc,GO,smoothstep(.06,.045,rim));S(m,o,hc,.25,.06);U(m,el(h-vec3(0,-.02,-.08),vec3(.4,.43,.38)),vec3(.03,.03,.1),.1);}
 // mat na su
 {vec3 q2=h-vec3(0,-.03,.2);vec3 aq=vec3(abs(q2.x),q2.yz);float md=el(q2,vec3(.29,.36,.2));vec3 mc=PO;float g=.9;
  vec2 e=aq.xy-vec2(.115,.06);e=e*ro(-.35);float ey=length(e/vec2(.085,.05))-1.;if(q2.z>0.){if(ey<0.){mc=CY;g=1.5;}else if(ey<.35)mc=vec3(.05,.05,.15);
  float my=-.17+2.2*q2.x*q2.x;if(abs(q2.y-my)<.014&&abs(q2.x)<.14){mc=vec3(.05,.05,.15);}
  float tx=aq.x-.125;if(tx<.02&&tx>-.02&&q2.y<-.02&&q2.y>-.15+abs(tx)*3.)mc=PU;
  float cr=abs(q2.x-.13-.05*sin(q2.y*28.)-.02*sin(q2.y*61.));if(q2.y>.12&&cr<.007)mc=CY,g=1.4;
  float dm=abs(q2.x)+abs(q2.y-.21)*.7;if(dm<.045)mc=GO;}
  U(m,md,mc,g);}
 // guong lon + manh vo
 {vec3 w=(p-vec3(0,1.02,.36))/.62;w.yz=w.yz*ro(.22);float dd=el(w,vec3(.23,.29,.05));U(m,.62*(length(vec2(length(w.xy/vec2(.8,1.))-.28,w.z))-.035-.008*sin(atan(w.x,w.y)*16.))*.7,GO,.95);vec3 mc=mix(vec3(.25,.5,.8),vec3(.9,1.,1.),smoothstep(-.02,.02,sin((w.x+w.y)*13.+.6)-.55));U(m,dd*.62,mc,.98);}
 for(int i=0;i<7;i++){float f=float(i);float t=f*.9+.4;vec3 c2=vec3(cos(t)*1.0,.55+.22*f+.08*sin(f*5.),sin(t)*.75-.15);vec3 w=p-c2;w.xy=w.xy*ro(f*1.7);w.yz=w.yz*ro(f*.8+.3);float s=.09+.03*sin(f*3.);float dd=max(max(abs(w.z)-.012,abs(w.x)*.9+w.y*.45-s),-w.y-s*.9);U(m,dd*.8,mix(CY,vec3(.95,1.,1.),smoothstep(-.1,.1,w.x+w.y*.5)),1.1);}
 return m;}
#elif PHAN==1
M map(vec3 p){M m=M(1e3,vec3(1),0.);
 vec3 s0=vec3(.3,1.2,0),hh=vec3(.5,.68,.06);vec3 z=p-s0,v=hh-s0;float t=clamp(dot(z,v)/dot(v,v),0.,.92);float l=length(z-v*t);float sl=l-mix(.15,.18,t);
 U(m,sl*.8,mix(IN,GO,smoothstep(.8,.81,t)*(1.-smoothstep(.9,.905,t))),.25);vec3 u=normalize(v);S(m,el(p-hh-u*.08,vec3(.1,.11,.1)),PO,.7,.02);
 for(int j=0;j<4;j++){float f=float(j)-1.5;vec3 k=hh+u*.14+vec3(0,0,f*.05);S(m,cap(p,k,k+vec3(-.04,-.14,f*.03),.04,.027),PO,.7,.02);}
 S(m,cap(p,hh+u*.06,hh+u*.1+vec3(-.08,-.05,.13),.042,.03),PO,.7,.02);
 return m;}
#else
M map(vec3 p){vec3 a=p;M m=M(1e3,vec3(1),0.);
 m.d=max(m.d,.015-p.x);return m;}
#endif
