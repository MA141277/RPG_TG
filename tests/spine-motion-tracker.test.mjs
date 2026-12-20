import { test } from 'node:test';
import assert from 'node:assert/strict';
const { detectGreenMarkers, matchMarkers, trackFrame, trackImagePatches, trackImageFeaturePatches, fitImageFeatureTransform } = await import('../tools/spine-motion-tracker.js');
function makeSyntheticMarkerImage(markers, size = { width: 90, height: 70, connector: null }) {
  const rgba = new Uint8ClampedArray(size.width * size.height * 4);
  for (let i = 0; i < rgba.length; i += 4) rgba[i + 3] = 255;
  for (const m of markers) for (let y = Math.max(0, Math.floor(m.y-m.radius)); y <= Math.min(size.height-1, Math.ceil(m.y+m.radius)); y++) for (let x = Math.max(0, Math.floor(m.x-m.radius)); x <= Math.min(size.width-1, Math.ceil(m.x+m.radius)); x++) if ((x-m.x)**2+(y-m.y)**2 <= m.radius**2) { const i=(y*size.width+x)*4; rgba[i]=110;rgba[i+1]=180;rgba[i+2]=100; }
  if (size.connector) for(let i=0;i<=100;i++){const t=i/100,x=Math.round(size.connector.x1+(size.connector.x2-size.connector.x1)*t),y=Math.round(size.connector.y1+(size.connector.y2-size.connector.y1)*t),half=Math.floor((size.connectorWidth||1)/2);for(let oy=-half;oy<=half;oy++)for(let ox=-half;ox<=half;ox++){const px=x+ox,py=y+oy;if(px<0||py<0||px>=size.width||py>=size.height)continue;const p=(py*size.width+px)*4;rgba[p]=110;rgba[p+1]=180;rgba[p+2]=100;}}
  return rgba;
}
test('detects two separated green circular markers and ignores a thin connector', () => {
  const rgba = makeSyntheticMarkerImage([{x:20,y:20,radius:5},{x:60,y:40,radius:6}], {width:90,height:70,connector:{x1:25,y1:20,x2:55,y2:40}});
  const result = detectGreenMarkers(rgba,90,70); assert.equal(result.candidates.length,2); assert.ok(Math.abs(result.candidates[0].x-20)<1); assert.ok(result.candidates.every(item=>item.confidence>=0.7));
});
test('does not turn a thick connected skeleton line into a chain of false joints', () => {
  const rgba = makeSyntheticMarkerImage([{x:30,y:50,radius:12},{x:130,y:50,radius:12}], {width:160,height:100,connector:{x1:42,y1:50,x2:118,y2:50},connectorWidth:9});
  const result = detectGreenMarkers(rgba,160,100,{markerRadius:8});
  assert.equal(result.candidates.length,2);
  assert.ok(Math.abs(result.candidates[0].x-30)<2);
  assert.ok(Math.abs(result.candidates[1].x-130)<2);
});
test('detects joints when the complete skeleton is one large connected component', () => {
  const rgba = makeSyntheticMarkerImage([{x:30,y:50,radius:12},{x:370,y:50,radius:12}], {width:400,height:100,connector:{x1:42,y1:50,x2:358,y2:50},connectorWidth:9});
  const result = detectGreenMarkers(rgba,400,100,{markerRadius:8});
  assert.equal(result.candidates.length,2);
  assert.ok(Math.abs(result.candidates[0].x-30)<2);
  assert.ok(Math.abs(result.candidates[1].x-370)<2);
});
test('keeps closely spaced joints distinct in a full-size connected skeleton', () => {
  const rgba = makeSyntheticMarkerImage(
    [{x:300,y:400,radius:8},{x:322,y:400,radius:8},{x:344,y:400,radius:8}],
    {width:720,height:960,connector:{x1:308,y1:400,x2:336,y2:400},connectorWidth:3},
  );
  const result = detectGreenMarkers(rgba,720,960);
  assert.equal(result.candidates.length,3,JSON.stringify(result.candidates));
  for (const [index, expectedX] of [300,322,344].entries()) assert.ok(Math.abs([...result.candidates].sort((a,b)=>a.x-b.x)[index].x-expectedX)<2,JSON.stringify(result.candidates));
});
test('matches nearest geometrically plausible candidate and reports missing point',()=>{const result=matchMarkers([{id:'shoulder',x:20,y:20,radius:5},{id:'elbow',x:60,y:40,radius:5}],[{x:21,y:20,radius:5,confidence:.9}],{maxDistance:12});assert.equal(result.points.shoulder.x,21);assert.equal(result.points.elbow,undefined);assert.deepEqual(result.unmatchedPrevious,['elbow']);});
test('assigns nearby candidates globally instead of losing a point to greedy order',()=>{const result=matchMarkers([{id:'near',x:0,y:0,radius:5},{id:'far',x:4,y:0,radius:5}],[{x:3,y:0,radius:5,confidence:.9},{x:-5,y:0,radius:5,confidence:.9}],{maxDistance:6});assert.equal(Object.keys(result.points).length,2);assert.equal(result.points.near.x,-5);assert.equal(result.points.far.x,3);});
test('uses recent movement to keep point identity through a close pass',()=>{const result=trackFrame({points:{left:{x:0,y:0,radius:5},right:{x:10,y:0,radius:5}},velocities:{left:{x:10,y:0},right:{x:-10,y:0}}},[{x:-3,y:0,radius:5,confidence:.9},{x:8,y:0,radius:5,confidence:.9}],{maxDistance:15});assert.equal(result.points.left.x,8);assert.equal(result.points.right.x,-3);});
test('tracks a bound image patch without detecting skeleton markers in the next frame',()=>{
  const width=80,height=60,make=()=>new Uint8ClampedArray(width*height*4),paint=(rgba,cx,cy)=>{
    for(let y=cy-5;y<=cy+5;y++)for(let x=cx-6;x<=cx+6;x++){if(x<0||y<0||x>=width||y>=height)continue;const v=((x-cx)*(x-cx)*3+(y-cy)*(y-cy)*5)%29;const i=(y*width+x)*4;rgba[i]=40+v;rgba[i+1]=90+v*2;rgba[i+2]=130+v*3;rgba[i+3]=255;}
  };
  const first=make(),next=make(); paint(first,30,25); paint(next,36,29);
  const result=trackImagePatches(first,width,height,next,width,height,{joint:{x:30,y:25}},{patchRadius:7,searchRadius:12});
  assert.ok(result.points.joint); assert.ok(Math.abs(result.points.joint.x-36)<=1); assert.ok(Math.abs(result.points.joint.y-29)<=1); assert.equal(result.statusByPoint.joint,'tracked');
});
test('tracks a patch from the immediately previous frame with local multiscale search',()=>{
  const width=100,height=80,make=()=>new Uint8ClampedArray(width*height*4),paint=(rgba,cx,cy,scale=1)=>{
    for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const px=Math.round(cx+x*scale),py=Math.round(cy+y*scale);if(px<0||py<0||px>=width||py>=height)continue;const i=(py*width+px)*4;const v=(x*x*7+y*y*11+x*y*3)%47;rgba[i]=35+v;rgba[i+1]=75+v*2;rgba[i+2]=120+v;rgba[i+3]=255;}
  };
  const previous=make(),current=make();paint(previous,40,35);paint(current,46,39);
  const result=trackImagePatches(previous,width,height,current,width,height,{joint:{x:40,y:35}},{patchRadius:8,searchRadius:14,multiscale:true});
  assert.ok(Math.abs(result.points.joint.x-46)<=1,JSON.stringify(result)); assert.ok(Math.abs(result.points.joint.y-39)<=1,JSON.stringify(result)); assert.equal(result.statusByPoint.joint,'tracked');
});
test('uses color and an expanded surrounding patch to reject a gray-similar skin distractor',()=>{
  const width=120,height=80,make=()=>new Uint8ClampedArray(width*height*4),paint=(rgba,cx,cy,color)=>{
    for(let y=cy-12;y<=cy+12;y++)for(let x=cx-12;x<=cx+12;x++){
      if(x<0||y<0||x>=width||y>=height)continue;
      const edge=Math.abs(x-cx)===12||Math.abs(y-cy)===12;
      const i=(y*width+x)*4,variation=((x-cx)*5+(y-cy)*3+50)%18;
      rgba[i]=Math.max(0,Math.min(255,color[0]+variation+(edge?80:0)));
      rgba[i+1]=Math.max(0,Math.min(255,color[1]+variation));
      rgba[i+2]=Math.max(0,Math.min(255,color[2]+variation));
      rgba[i+3]=255;
    }
  };
  const previous=make(),current=make();
  paint(previous,30,35,[45,145,200]);
  paint(previous,85,35,[123,123,123]);
  paint(current,36,39,[123,123,123]);
  paint(current,80,39,[45,145,200]);
  const result=trackImagePatches(previous,width,height,current,width,height,{joint:{x:30,y:35}},{patchRadius:7,referenceRadius:18,searchRadius:70,multiscale:false,minimumScore:.55});
  assert.ok(Math.abs(result.points.joint.x-80)<=1,JSON.stringify(result));
  assert.ok(Math.abs(result.points.joint.y-39)<=1,JSON.stringify(result));
});
test('marks point lost instead of silently reusing stale coordinate',()=>{const result=trackFrame({points:{elbow:{x:60,y:40}},missingCounts:{elbow:1}},[],{maxMissingFrames:2});assert.equal(result.statusByPoint.elbow,'lost');assert.equal(result.points.elbow,undefined);});
test('exposes local feature tracking for partially occluded reference regions',()=>{
  assert.equal(typeof trackImageFeaturePatches,'function');
});
test('matches image-level character features and recovers scale and translation from a grid-backed reference', () => {
  const sourceWidth=320,sourceHeight=400,targetWidth=220,targetHeight=250;
  const source=new Uint8ClampedArray(sourceWidth*sourceHeight*4);
  const target=new Uint8ClampedArray(targetWidth*targetHeight*4);
  const fill=(data,width,left,top,right,bottom,color)=>{
    for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){const i=(y*width+x)*4;data[i]=color[0];data[i+1]=color[1];data[i+2]=color[2];data[i+3]=255;}
  };
  for(let i=0;i<source.length;i+=4){source[i]=18;source[i+1]=24;source[i+2]=28;source[i+3]=255;}
  for(let i=0;i<target.length;i+=4){target[i]=18;target[i+1]=24;target[i+2]=28;target[i+3]=255;}
  fill(source,sourceWidth,118,92,202,260,[95,125,150]);
  fill(source,sourceWidth,136,42,184,104,[236,173,118]);
  fill(source,sourceWidth,130,35,190,58,[216,106,48]);
  fill(source,sourceWidth,144,65,152,72,[28,33,40]);
  fill(source,sourceWidth,168,65,176,72,[28,33,40]);
  fill(source,sourceWidth,125,116,140,220,[220,82,64]);
  fill(source,sourceWidth,180,116,195,220,[42,165,150]);
  fill(source,sourceWidth,122,270,151,365,[52,79,130]);
  fill(source,sourceWidth,169,270,198,365,[145,91,49]);
  for(let y=105;y<250;y+=17)fill(source,sourceWidth,145,y,174,y+3,[230,202,112]);
  for(let y=0;y<sourceHeight;y+=32)fill(source,sourceWidth,0,y,sourceWidth,y+1,[45,52,57]);
  for(let x=0;x<sourceWidth;x+=32)fill(source,sourceWidth,x,0,x+1,sourceHeight,[45,52,57]);
  const scale=0.5,offsetX=20,offsetY=15;
  for(let y=0;y<sourceHeight;y++)for(let x=0;x<sourceWidth;x++){
    const from=(y*sourceWidth+x)*4,tx=Math.round(offsetX+x*scale),ty=Math.round(offsetY+y*scale);
    if(tx<0||ty<0||tx>=targetWidth||ty>=targetHeight)continue;
    if(source[from]===45&&source[from+1]===52&&source[from+2]===57)continue;
    const to=(ty*targetWidth+tx)*4;
    target.set(source.subarray(from,from+4),to);
  }
  const fit=fitImageFeatureTransform(source,sourceWidth,sourceHeight,target,targetWidth,targetHeight);
  assert.ok(Math.abs(fit.scale-scale)<0.04,JSON.stringify(fit));
  assert.ok(Math.abs(fit.offsetX-offsetX)<4,JSON.stringify(fit));
  assert.ok(Math.abs(fit.offsetY-offsetY)<4,JSON.stringify(fit));
  assert.ok(fit.inliers>=6,JSON.stringify(fit));
});
