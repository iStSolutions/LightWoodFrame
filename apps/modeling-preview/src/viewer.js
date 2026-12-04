import * as THREE from 'three';
import * as OBC from '@thatopen/components';
export function mountViewer(container,model,onSelect){
 const components=new OBC.Components();
 try{
 const world=components.get(OBC.Worlds).create();
 world.scene=new OBC.SimpleScene(components);
 world.renderer=new OBC.SimpleRenderer(components,container);
 world.camera=new OBC.SimpleCamera(components);
 components.init();world.scene.setup();world.scene.three.background=new THREE.Color('#edf1f5');
 const group=new THREE.Group();world.scene.three.add(group);
 const vector=v=>new THREE.Vector3(v[0],v[2],-v[1]);
 const colors={stud:0xc59b65,plate:0xac804d,joist:0xe0b887,rim:0xa17a52,rafter:0x9d7548},mats=new Map();
 for(const member of model.members){
  const a=vector(member.from),b=vector(member.to),axis=b.clone().sub(a),len=axis.length(),x=axis.normalize();
  const z=vector(member.up).addScaledVector(x,-vector(member.up).dot(x)).normalize(),y=new THREE.Vector3().crossVectors(z,x).normalize();
  if(!mats.has(member.kind))mats.set(member.kind,new THREE.MeshLambertMaterial({color:colors[member.kind]}));
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(len,...member.section),mats.get(member.kind));
  mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));mesh.position.copy(a.clone().add(b).multiplyScalar(.5));mesh.userData.member=member;group.add(mesh);
 }
 const box=new THREE.Box3().setFromObject(group),c=box.getCenter(new THREE.Vector3()),s=box.getSize(new THREE.Vector3()).length();
 const fit=()=>world.camera.controls.setLookAt(c.x+s,c.y+s*.65,c.z+s,c.x,c.y,c.z,true);fit();
 const grid=new THREE.GridHelper(Math.max(model.parameters.width,model.parameters.depth)*2,20,0x9aa4b2,0xcbd0d6);grid.position.set(c.x,-.02,c.z);world.scene.three.add(grid);
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2(),canvas=world.renderer.three.domElement,selectedMat=new THREE.MeshLambertMaterial({color:0x2c80be});
 let selected=null,oldMat=null,start=null;
 const down=e=>{start=[e.clientX,e.clientY]};
 const up=e=>{if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5){start=null;return}start=null;const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,world.camera.three);const hit=ray.intersectObjects(group.children.filter(o=>o.visible),false)[0];if(selected)selected.material=oldMat;selected=hit?.object??null;if(selected){oldMat=selected.material;selected.material=selectedMat}onSelect(selected?.userData.member??null)};
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);
 return {fit,filter(level){if(selected)selected.material=oldMat;selected=null;onSelect(null);for(const o of group.children)o.visible=level===0||o.userData.member.level===level},dispose(){canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerup',up);if(selected)selected.material=oldMat;selectedMat.dispose();components.dispose()}};
 }catch(error){components.dispose();throw error}
}
