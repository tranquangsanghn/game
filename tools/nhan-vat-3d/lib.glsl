#version 300 es
precision highp float; precision highp int;
out vec4 O;
#define PI 3.14159265
struct M{float d;vec3 c;float g;};
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float sp(vec3 p,float r){return length(p)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,s=b-a;float h=clamp(dot(q,s)/dot(s,s),0.,1.);return (length(q-s*h)-mix(r1,r2,h))*.95;}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float to(vec3 p,float A,float r){return length(vec2(length(p.xz)-A,p.y))-r;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smi(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
void U(inout M a,float d,vec3 c,float g){if(d<a.d)a=M(d,c,g);}
void S(inout M a,float d,vec3 c,float g,float k){float h=clamp(.5+.5*(d-a.d)/k,0.,1.);float D=mix(d,a.d,h)-k*h*(1.-h);h=smoothstep(.35,.65,h);a=M(D,mix(c,a.c,h),mix(g,a.g,h));}
// mat: tam c, ban kinh r, huong nhin n
void eye(inout M m,vec3 p,vec3 c,vec3 r,vec3 n,vec3 iris,float a){vec3 q=p-c;float d=el(q,r);if(d>=m.d)return;
 vec3 u=normalize(q/r);float t=acos(clamp(dot(u,normalize(n)),-1.,1.));vec3 col=vec3(.97);
 col=mix(col,iris*.35,1.-smoothstep(a,a+.05,t));col=mix(col,iris*(1.25-.8*smoothstep(-.5,.5,u.y-normalize(n).y)),1.-smoothstep(a-.12,a-.07,t));col=mix(col,vec3(.02),1.-smoothstep(a*.52,a*.52+.05,t));
 float h1=length(u-normalize(normalize(n)+vec3(.24,.3,0))),h2=length(u-normalize(normalize(n)+vec3(-.2,-.24,0)));
 col=mix(col,vec3(1.3),1.-smoothstep(.15,.19,h1));col=mix(col,vec3(1.),1.-smoothstep(.07,.1,h2));m=M(d,col,.95);}
void fist(inout M m,vec3 p,vec3 c,float r,float s,vec3 col,float g){vec3 q=(p-c)/r;float d=el(q,vec3(.95,.85,.8));
 for(int i=0;i<4;i++){float x=(float(i)-1.5)*.44;d=smi(d,cap(q,vec3(x,.32,.62),vec3(x,-.3,.72),.27,.25),.1);}
 d=smi(d,cap(q,vec3(-s*.85,.0,.3),vec3(-s*.25,-.25,1.02),.27,.24),.08);S(m,d*r,col,g,.03);}
float leaf(vec3 p,vec3 r){float d=el(p,r);return d;}
