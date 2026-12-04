/** Independent geometry-only spike, inspired by Timberframe Studio's primitive/member separation. No upstream code copied. Not F001 canonical model. */
export function generatePreview(p){
  const {width,depth,stories,height,spacing,pitch}=p;
  if(![width,depth,height,spacing,pitch].every(Number.isFinite)||width<3||width>15||depth<3||depth>15||height<2.2||height>4||spacing<.2||spacing>.61||pitch<.2||pitch>.8||![1,2].includes(stories))throw Error("Unsupported preview dimensions");
  const t=.0381,d=.0889,jd=.18415, members=[];
  const add=(id,kind,from,to,section,up,level)=>{if(Math.hypot(...to.map((v,i)=>v-from[i]))<1e-8)throw Error("Zero length");members.push({id,kind,from,to,section,up,level,status:"NOT CHECKED"})};
  const grid=L=>{const a=[t/2];for(let i=1;i*spacing<L-t;i++)a.push(i*spacing);a.push(L-t/2);return a};
  for(let k=0;k<stories;k++){
    const z=k*(height+jd),level=k+1;
    const walls=[[[0,d/2],[width,d/2]],[[width-d/2,d],[width-d/2,depth-d]],[[width,depth-d/2],[0,depth-d/2]],[[d/2,depth-d],[d/2,d]]];
    walls.forEach(([a,b],w)=>{
      const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0],0],id=`L${level}-W${w+1}`,at=(s,e)=>[a[0]+u[0]*s,a[1]+u[1]*s,e];
      add(id+"-bottom","plate",at(0,z+t/2),at(L,z+t/2),[d,t],[0,0,1],level);
      for(let j=0;j<2;j++){const e=z+height-(j+.5)*t;add(id+"-top-"+j,"plate",at(0,e),at(L,e),[d,t],[0,0,1],level)}
      grid(L).forEach((s,i)=>add(id+"-stud-"+i,"stud",at(s,z+t),at(s,z+height-2*t),[t,d],n,level));
    });
    if(k<stories-1){
      const e=z+height+jd/2;
      grid(width).forEach((x,i)=>add(`L${level}-J${i}`,"joist",[x,t,e],[x,depth-t,e],[t,jd],[0,0,1],level));
      [t/2,depth-t/2].forEach((y,i)=>add(`L${level}-RIM${i}`,"rim",[0,y,e],[width,y,e],[t,jd],[0,0,1],level));
    }
  }
  const e=(stories-1)*(height+jd)+height,ridge=e+depth/2*pitch;
  grid(width).forEach((x,i)=>{
    add(`RF-${i}-A`,"rafter",[x,0,e],[x,depth/2,ridge],[t,jd],[0,0,1],stories+1);
    add(`RF-${i}-B`,"rafter",[x,depth/2,ridge],[x,depth,e],[t,jd],[0,0,1],stories+1);
  });
  return {schema:"preview-only/1",units:"m",axes:"XY ground, Z up",status:"NOT CHECKED",parameters:{...p},members,limitations:["Visual concept only; no verified supports, material, openings, load path, roof thrust or connections.","IDs stable only for identical input; persistent edit identity awaits F001."]};
}
export const SAMPLE = {"width":9.75,"depth":8.53,"stories":2,"height":2.7432,"spacing":0.4064,"pitch":0.5};
