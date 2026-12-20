
  function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
  function green(data,i){const r=data[i],g=data[i+1],b=data[i+2];return g>r*1.15&&g>b*1.08&&g>80&&g-r>20}
  function detectGreenMarkersLegacy(rgba,width,height,options={}){
    const minArea=options.minArea||8,maxArea=options.maxArea||width*height,mask=new Uint8Array(width*height),seen=new Uint8Array(width*height),components=[];
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){const p=y*width+x;if(!green(rgba,p*4))continue;mask[p]=1;}
    const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(let p=0;p<mask.length;p++){if(!mask[p]||seen[p])continue;const q=[p];seen[p]=1;const pts=[];for(let h=0;h<q.length;h++){const n=q[h],x=n%width,y=Math.floor(n/width);pts.push([x,y]);for(const [dx,dy] of dirs){const nx=x+dx,ny=y+dy;if(nx>=0&&nx<width&&ny>=0&&ny<height){const ni=ny*width+nx;if(mask[ni]&&!seen[ni]){seen[ni]=1;q.push(ni);}}}}if(pts.length>=minArea&&pts.length<=maxArea)components.push(pts);}
    const out=[];
    for(const pts of components){let minX=width,minY=height,maxX=0,maxY=0,sx=0,sy=0;for(const [x,y] of pts){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);sx+=x;sy+=y;}const w=maxX-minX+1,h=maxY-minY+1,area=pts.length,aspect=Math.max(w,h)/Math.max(1,Math.min(w,h));if(aspect>2.2 || area>100){const candidates=[];const radius=options.markerRadius||Math.max(5,Math.min(14,Math.round(Math.min(width,height)*.012)));for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){let count=0;for(let yy=Math.max(minY,y-radius);yy<=Math.min(maxY,y+radius);yy++)for(let xx=Math.max(minX,x-radius);xx<=Math.min(maxX,x+radius);xx++)if(mask[yy*width+xx])count++;let ring=0;for(let sample=0;sample<24;sample++){const angle=sample*Math.PI/12,xx=Math.round(x+Math.cos(angle)*radius*.75),yy=Math.round(y+Math.sin(angle)*radius*.75);if(xx>=0&&yy>=0&&xx<width&&yy<height&&mask[yy*width+xx])ring++;}if(count>=Math.PI*radius*radius*.9&&ring>=18)candidates.push({x,y,count});}candidates.sort((a,b)=>b.count-a.count);for(const c of candidates){if(out.every(o=>dist(o,c)>radius*3.5)){let rx=0,ry=0,rc=0;for(let yy=Math.max(minY,c.y-radius);yy<=Math.min(maxY,c.y+radius);yy++)for(let xx=Math.max(minX,c.x-radius);xx<=Math.min(maxX,c.x+radius);xx++)if(mask[yy*width+xx]&&(xx-c.x)**2+(yy-c.y)**2<=radius*radius){rx+=xx;ry+=yy;rc++;}out.push({x:rc?rx/rc:c.x,y:rc?ry/rc:c.y,radius,radiusConfidence:Math.min(1,c.count/(Math.PI*radius*radius)),confidence:.8});}}}else{const cx=sx/area,cy=sy/area;const radius=Math.sqrt(area/Math.PI);const circularity=Math.min(1,Math.min(w,h)/Math.max(w,h));if(circularity>=.72&&area>=minArea)out.push({x:cx,y:cy,radius,confidence:Math.min(1,.55+.45*circularity)});}}
    out.sort((a,b)=>a.y-b.y||a.x-b.x);return {candidates:out,diagnostics:{componentCount:components.length}};
  }
  function detectGreenMarkers(rgba, width, height, options = {}) {
    const mask = new Uint8Array(width * height), seen = new Uint8Array(width * height), components = [];
    for (let pixel = 0; pixel < mask.length; pixel++) if (green(rgba, pixel * 4)) mask[pixel] = 1;
    const prefix = new Uint32Array((width + 1) * (height + 1));
    for (let y = 1; y <= height; y++) {
      let row = 0;
      for (let x = 1; x <= width; x++) {
        row += mask[(y - 1) * width + x - 1];
        prefix[y * (width + 1) + x] = prefix[(y - 1) * (width + 1) + x] + row;
      }
    }
    const rectSum = (left, top, right, bottom) => {
      const stride = width + 1;
      return prefix[(bottom + 1) * stride + right + 1] - prefix[top * stride + right + 1]
        - prefix[(bottom + 1) * stride + left] + prefix[top * stride + left];
    };
    const neighbors = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let pixel = 0; pixel < mask.length; pixel++) {
      if (!mask[pixel] || seen[pixel]) continue;
      const queue = [pixel], points = [];
      seen[pixel] = 1;
      for (let head = 0; head < queue.length; head++) {
        const current = queue[head], x = current % width, y = Math.floor(current / width);
        points.push([x, y]);
        for (const [dx, dy] of neighbors) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const next = ny * width + nx;
          if (mask[next] && !seen[next]) { seen[next] = 1; queue.push(next); }
        }
      }
      if (points.length >= (options.minArea || 8) && points.length <= (options.maxArea || width * height)) components.push(points);
    }
    const radius = options.markerRadius || Math.max(5, Math.min(14, Math.round(Math.min(width, height) * 0.012)));
    const out = [];
    for (const points of components) {
      let minX = width, minY = height, maxX = 0, maxY = 0, sx = 0, sy = 0;
      for (const [x, y] of points) {
        minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); sx += x; sy += y;
      }
      const w = maxX - minX + 1, h = maxY - minY + 1, aspect = Math.max(w, h) / Math.max(1, Math.min(w, h));
      if (aspect <= 2.2 && points.length <= 100) {
        const circularity = Math.min(w, h) / Math.max(w, h);
        if (circularity >= 0.72) out.push({ x: sx / points.length, y: sy / points.length, radius: Math.sqrt(points.length / Math.PI), confidence: Math.min(1, 0.55 + 0.45 * circularity) });
        continue;
      }
      const candidates = [];
      for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
        const left = Math.max(0, x - radius), top = Math.max(0, y - radius), right = Math.min(width - 1, x + radius), bottom = Math.min(height - 1, y + radius);
        const count = rectSum(left, top, right, bottom);
        let ring = 0;
        const ringQuadrants = [0, 0, 0, 0];
        for (let sample = 0; sample < 24; sample++) {
          const angle = sample * Math.PI / 12, px = Math.round(x + Math.cos(angle) * radius * 0.75), py = Math.round(y + Math.sin(angle) * radius * 0.75);
          if (px >= 0 && py >= 0 && px < width && py < height && mask[py * width + px]) {
            ring++;
            const quadrant = (Math.cos(angle) < 0 ? 1 : 0) + (Math.sin(angle) < 0 ? 2 : 0);
            ringQuadrants[quadrant]++;
          }
        }
        if (count >= Math.PI * radius * radius * 0.65 && ring >= 16 && ringQuadrants.every((value) => value >= 3)) candidates.push({ x, y, count, ring });
      }
      candidates.sort((a, b) => b.count - a.count);
      for (const candidate of candidates) {
        if (out.some((point) => dist(point, candidate) <= radius * 2.2)) continue;
        let xSum = 0, ySum = 0, total = 0;
        for (let y = Math.max(minY, candidate.y - radius); y <= Math.min(maxY, candidate.y + radius); y++) {
          for (let x = Math.max(minX, candidate.x - radius); x <= Math.min(maxX, candidate.x + radius); x++) {
            if (mask[y * width + x] && (x - candidate.x) ** 2 + (y - candidate.y) ** 2 <= radius ** 2) { xSum += x; ySum += y; total++; }
          }
        }
        out.push({ x: total ? xSum / total : candidate.x, y: total ? ySum / total : candidate.y, radius, radiusConfidence: candidate.ring / 24, confidence: 0.8 });
      }
    }
    out.sort((a, b) => (b.radiusConfidence || b.confidence) - (a.radiusConfidence || a.confidence));
    const deduplicated = [];
    for (const point of out) if (deduplicated.every((other) => dist(point, other) > radius * 2.2)) deduplicated.push(point);
    deduplicated.sort((a, b) => a.y - b.y || a.x - b.x);
    return { candidates: deduplicated, diagnostics: { componentCount: components.length } };
  }

  function matchMarkers(previous,candidates,options={}){
    const maxDistance=options.maxDistance||40,rows=previous||[],columns=candidates||[],points={},unmatchedPrevious=[],usedCandidates=new Set();
    if(!rows.length)return{points,unmatchedPrevious,unmatchedCandidates:columns.map((_,i)=>i)};
    const dummyCost=maxDistance+0.01,invalidCost=dummyCost*(rows.length+columns.length+2);
    const costs=rows.map(prev=>[
      ...columns.map(candidate=>{
        const distance=dist(prev,candidate);
        if(distance>maxDistance)return invalidCost;
        const predicted=prev.predicted||prev;
        const motionDistance=dist(predicted,candidate);
        const radiusPenalty=Math.abs((prev.radius||1)-(candidate.radius||prev.radius||1));
        return distance*.35+motionDistance*.65+radiusPenalty*.5;
      }),
      ...rows.map((_,index)=>dummyCost+(index===rows.indexOf(prev)?0:0.001)),
    ]);
    const n=rows.length,m=columns.length+n,u=new Float64Array(n+1),v=new Float64Array(m+1),p=new Int32Array(m+1),way=new Int32Array(m+1);
    for(let i=1;i<=n;i++){
      p[0]=i;let j0=0;const minv=new Float64Array(m+1);minv.fill(Infinity);const used=new Uint8Array(m+1);
      do{
        used[j0]=1;const i0=p[j0];let delta=Infinity,j1=0;
        for(let j=1;j<=m;j++)if(!used[j]){const current=costs[i0-1][j-1]-u[i0]-v[j];if(current<minv[j]){minv[j]=current;way[j]=j0;}if(minv[j]<delta){delta=minv[j];j1=j;}}
        for(let j=0;j<=m;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta;}else minv[j]-=delta;
        j0=j1;
      }while(p[j0]!==0);
      do{const j1=way[j0];p[j0]=p[j1];j0=j1;}while(j0!==0);
    }
    for(let j=1;j<=columns.length;j++)if(p[j]){const row=p[j]-1;const prev=rows[row];if(dist(prev,columns[j-1])<=maxDistance){points[prev.id]={...columns[j-1],id:prev.id};usedCandidates.add(j-1);}}
    for(const prev of rows)if(!points[prev.id])unmatchedPrevious.push(prev.id);
    return{points,unmatchedPrevious,unmatchedCandidates:columns.map((_,i)=>i).filter(i=>!usedCandidates.has(i))};
  }
  function trackFrame(previousState,candidates,options={}){
    const velocities=previousState?.velocities||{};
    const previous=Object.entries(previousState?.points||{}).map(([id,point])=>{const velocity=velocities[id]||{x:0,y:0};const speed=Math.hypot(velocity.x,velocity.y),limit=(options.maxDistance||40)*.75,factor=speed>limit?limit/speed:1;return{...point,id,predicted:{x:point.x+velocity.x*factor,y:point.y+velocity.y*factor}};});
    const matched=matchMarkers(previous,candidates,options),maxMissingFrames=options.maxMissingFrames||2,statusByPoint={},confidenceByPoint={},missingCounts={...(previousState?.missingCounts||{})},nextVelocities={...velocities};
    for(const point of previous){const current=matched.points[point.id];if(current){missingCounts[point.id]=0;statusByPoint[point.id]=current.confidence<(options.lowConfidence||.6)?'low-confidence':'tracked';confidenceByPoint[point.id]=current.confidence;nextVelocities[point.id]={x:current.x-point.x,y:current.y-point.y};}else{missingCounts[point.id]=(missingCounts[point.id]||0)+1;statusByPoint[point.id]=missingCounts[point.id]>=maxMissingFrames?'lost':'unrecognized';delete nextVelocities[point.id];}}
    return{points:matched.points,statusByPoint,confidenceByPoint,missingCounts,velocities:nextVelocities,unmatchedCandidates:matched.unmatchedCandidates};
  }

  function imageLuma(rgba,width,x,y){
    if(x<0||y<0||x>=width)return 0;
    const i=(y*width+x)*4;
    return rgba[i+3]<20?0:rgba[i]*.299+rgba[i+1]*.587+rgba[i+2]*.114;
  }

  function imageColor(rgba,width,height,x,y){
    if(x<0||y<0||x>=width||y>=height)return null;
    const i=(y*width+x)*4;
    return rgba[i+3]<20?[0,0,0]:[rgba[i],rgba[i+1],rgba[i+2]];
  }

  function imageGradient(rgba,width,height,x,y){
    const center=imageLuma(rgba,width,x,y);
    const right=imageLuma(rgba,width,Math.min(width-1,x+1),y);
    const down=imageLuma(rgba,width,x,Math.min(height-1,y+1));
    return Math.min(255,Math.hypot(right-center,down-center));
  }

  function patchScore(reference,referenceWidth,referenceHeight,target,targetWidth,targetHeight,source,centerX,centerY,radius,scale=1){
    const sampleStep=1;
    const expectedSamples=Math.ceil((radius*2+1)/sampleStep)**2;
    const sampleWeight=(ox,oy)=>Math.hypot(ox,oy)<=radius*.55?1:.35;
    let sourceMean=0,targetMean=0,sourceRgb=[0,0,0],targetRgb=[0,0,0],count=0;
    for(let oy=-radius;oy<=radius;oy+=sampleStep)for(let ox=-radius;ox<=radius;ox+=sampleStep){
      const sx=Math.round(source.x+ox),sy=Math.round(source.y+oy),tx=Math.round(centerX+ox*scale),ty=Math.round(centerY+oy*scale);
      if(sx<0||sy<0||sx>=referenceWidth||sy>=referenceHeight||tx<0||ty<0||tx>=targetWidth||ty>=targetHeight)continue;
      const sourceColor=imageColor(reference,referenceWidth,referenceHeight,sx,sy),targetColor=imageColor(target,targetWidth,targetHeight,tx,ty);
      if(!sourceColor||!targetColor)continue;
      const weight=sampleWeight(ox,oy);
      sourceMean+=imageLuma(reference,referenceWidth,sx,sy)*weight;targetMean+=imageLuma(target,targetWidth,tx,ty)*weight;
      for(let channel=0;channel<3;channel++){sourceRgb[channel]+=sourceColor[channel]*weight;targetRgb[channel]+=targetColor[channel]*weight;}
      count+=weight;
    }
    if(count<Math.max(9,expectedSamples*.45))return -1;
    sourceMean/=count;targetMean/=count;sourceRgb=sourceRgb.map(value=>value/count);targetRgb=targetRgb.map(value=>value/count);
    let numerator=0,sourceEnergy=0,targetEnergy=0,colorDistance=0,edgeDistance=0,edgeCount=0;
    for(let oy=-radius;oy<=radius;oy+=sampleStep)for(let ox=-radius;ox<=radius;ox+=sampleStep){
      const sx=Math.round(source.x+ox),sy=Math.round(source.y+oy),tx=Math.round(centerX+ox*scale),ty=Math.round(centerY+oy*scale);
      if(sx<0||sy<0||sx>=referenceWidth||sy>=referenceHeight||tx<0||ty<0||tx>=targetWidth||ty>=targetHeight)continue;
      const sourceColor=imageColor(reference,referenceWidth,referenceHeight,sx,sy),targetColor=imageColor(target,targetWidth,targetHeight,tx,ty);
      if(!sourceColor||!targetColor)continue;
      const a=imageLuma(reference,referenceWidth,sx,sy)-sourceMean,b=imageLuma(target,targetWidth,tx,ty)-targetMean;
      const weight=sampleWeight(ox,oy);
      numerator+=a*b*weight;sourceEnergy+=a*a*weight;targetEnergy+=b*b*weight;
      let rgbDelta=0;
      for(let channel=0;channel<3;channel++)rgbDelta+=(sourceColor[channel]-sourceRgb[channel]-(targetColor[channel]-targetRgb[channel]))**2;
      colorDistance+=Math.sqrt(rgbDelta)*weight;
      if(Math.hypot(ox,oy)>=radius*.55){edgeDistance+=Math.abs(imageGradient(reference,referenceWidth,referenceHeight,sx,sy)-imageGradient(target,targetWidth,targetHeight,tx,ty));edgeCount++;}
    }
    const lumaScore=numerator/Math.sqrt(Math.max(1e-9,sourceEnergy*targetEnergy));
    const colorScore=1-Math.min(1,colorDistance/(Math.max(1,count)*441));
    const edgeScore=1-Math.min(1,edgeDistance/(Math.max(1,edgeCount)*255));
    return lumaScore*.5+colorScore*.3+edgeScore*.2;
  }

  function trackImagePatches(reference,referenceWidth,referenceHeight,target,targetWidth,targetHeight,points,options={}){
    const patchRadius=options.patchRadius||9,referenceRadius=Math.max(patchRadius,options.referenceRadius||Math.ceil(patchRadius*2.5)),searchRadius=options.searchRadius||Math.max(24,referenceRadius*3),statusByPoint={},confidenceByPoint={},tracked={};
    for(const [id,source] of Object.entries(points||{})){
      const template=options.templateFromCurrent
        ? {x:source.x,y:source.y}
        : {x:source.referenceX??source.x,y:source.referenceY??source.y};
      let best={score:-1,x:source.x,y:source.y};
      const scales=options.multiscale===false?[1]:[1,0.88,1.14];
      const searchStep=options.searchStep|| (searchRadius>=40?2:1);
      for(const scale of scales){
        const localSearchRadius=scale===1?searchRadius:Math.min(searchRadius,options.scaleSearchRadius||Math.max(12,searchStep*4));
        const searchCenterX=scale===1?source.x:best.x,searchCenterY=scale===1?source.y:best.y;
        let scaleBest={score:-1,x:source.x,y:source.y,scale};
        for(let y=Math.round(searchCenterY-localSearchRadius);y<=Math.round(searchCenterY+localSearchRadius);y+=searchStep)for(let x=Math.round(searchCenterX-localSearchRadius);x<=Math.round(searchCenterX+localSearchRadius);x+=searchStep){
          const score=patchScore(reference,referenceWidth,referenceHeight,target,targetWidth,targetHeight,template,x,y,referenceRadius,scale);
          if(score>scaleBest.score)scaleBest={score,x,y,scale};
        }
        if(searchStep>1){
          const refineRadius=searchStep*2;
          for(let y=Math.round(scaleBest.y-refineRadius);y<=Math.round(scaleBest.y+refineRadius);y++)for(let x=Math.round(scaleBest.x-refineRadius);x<=Math.round(scaleBest.x+refineRadius);x++){
            const score=patchScore(reference,referenceWidth,referenceHeight,target,targetWidth,targetHeight,template,x,y,referenceRadius,scale);
            if(score>scaleBest.score)scaleBest={score,x,y,scale};
          }
        }
        if(scaleBest.score>best.score)best=scaleBest;
      }
      const minimum=options.minimumScore??.55;
      if(best.score>=minimum){tracked[id]={...source,x:best.x,y:best.y,confidence:Math.max(0,Math.min(1,(best.score+1)/2)),id};statusByPoint[id]='tracked';confidenceByPoint[id]=tracked[id].confidence;}
      else statusByPoint[id]='unrecognized';
    }
    return {points:tracked,statusByPoint,confidenceByPoint};
  }

  const briefPairs = (() => {
    let seed = 0x6d2b79f5;
    const random = () => { seed = Math.imul(seed ^ (seed >>> 15), seed | 1); seed ^= seed + Math.imul(seed ^ (seed >>> 7), seed | 61); return ((seed ^ (seed >>> 14)) >>> 0) / 4294967296; };
    const pairs = new Int8Array(256 * 4);
    for (let i = 0; i < pairs.length; i++) pairs[i] = Math.round(random() * 16 - 8);
    return pairs;
  })();
  const bitCount = Uint8Array.from({length:256},(_,value)=>{let count=0;for(let bits=value;bits;bits&=bits-1)count++;return count;});

  function grayPyramid(rgba,width,height,factor){
    const resizeFactor=Math.min(1,640/Math.max(width,height))*factor;
    const levelWidth=Math.max(24,Math.round(width*resizeFactor)),levelHeight=Math.max(24,Math.round(height*resizeFactor));
    const gray=new Uint8Array(levelWidth*levelHeight);
    for(let y=0;y<levelHeight;y++)for(let x=0;x<levelWidth;x++){
      const sx=Math.min(width-1,Math.floor((x+0.5)/resizeFactor)),sy=Math.min(height-1,Math.floor((y+0.5)/resizeFactor)),i=(sy*width+sx)*4;
      gray[y*levelWidth+x]=rgba[i+3]<20?0:Math.round(rgba[i]*.299+rgba[i+1]*.587+rgba[i+2]*.114);
    }
    return {gray,width:levelWidth,height:levelHeight,factor:resizeFactor};
  }

  function detectImageFeatures(rgba,width,height){
    const features=[];
    for(const levelScale of [1,.75,.5,.35]){
      const {gray, width: w, height: h, factor}=grayPyramid(rgba,width,height,levelScale);
      const candidates=[];
      for(let y=10;y<h-10;y++)for(let x=10;x<w-10;x++){
        let xx=0,yy=0,xy=0;
        for(let oy=-1;oy<=1;oy++)for(let ox=-1;ox<=1;ox++){
          const i=(y+oy)*w+x+ox,gx=gray[i+1]-gray[i-1],gy=gray[i+w]-gray[i-w];
          xx+=gx*gx;yy+=gy*gy;xy+=gx*gy;
        }
        const trace=xx+yy,response=xx*yy-xy*xy-.04*trace*trace;
        if(response<=10000)continue;
        let maximum=true;
        for(let oy=-1;oy<=1&&maximum;oy++)for(let ox=-1;ox<=1;ox++){
          if(!ox&&!oy)continue;
          const i=(y+oy)*w+x+ox,gx=gray[i+1]-gray[i-1],gy=gray[i+w]-gray[i-w],a=gx*gx,b=gy*gy,c=gx*gy,other=a*b-c*c-.04*(a+b)*(a+b);
          if(other>response){maximum=false;break;}
        }
        if(maximum)candidates.push({x,y,response});
      }
      candidates.sort((a,b)=>b.response-a.response);
      const selected=[];
      for(const point of candidates){
        if(selected.some(other=>(other.x-point.x)**2+(other.y-point.y)**2<64))continue;
        selected.push(point);
        const descriptor=new Uint8Array(32);
        for(let bit=0;bit<256;bit++){
          const offset=bit*4,a=gray[(point.y+briefPairs[offset+1])*w+point.x+briefPairs[offset]],b=gray[(point.y+briefPairs[offset+3])*w+point.x+briefPairs[offset+2]];
          if(a<b)descriptor[bit>>3]|=1<<(bit&7);
        }
        features.push({x:point.x/factor,y:point.y/factor,descriptor});
        if(selected.length>=220)break;
      }
    }
    return features;
  }

  function descriptorDistance(a,b){let distance=0;for(let i=0;i<a.length;i++)distance+=bitCount[a[i]^b[i]];return distance;}

  function matchImageFeatures(source,target){
    const sourceBest=new Array(source.length),targetBest=new Int32Array(target.length),targetDistance=new Uint16Array(target.length);
    targetBest.fill(-1);targetDistance.fill(257);
    for(let i=0;i<source.length;i++){
      let bestIndex=-1,best=257,second=257;
      for(let j=0;j<target.length;j++){
        const distance=descriptorDistance(source[i].descriptor,target[j].descriptor);
        if(distance<best){second=best;best=distance;bestIndex=j;}else if(distance<second)second=distance;
        if(distance<targetDistance[j]){targetDistance[j]=distance;targetBest[j]=i;}
      }
      sourceBest[i]={index:bestIndex,best,second};
    }
    const matches=[];
    for(let i=0;i<sourceBest.length;i++){
      const match=sourceBest[i];
      if(match.index<0||match.best>112||match.best>=match.second*.88||targetBest[match.index]!==i)continue;
      matches.push({source:source[i],target:target[match.index],distance:match.best});
    }
    return matches;
  }

  function median(values){
    const sorted=[...values].sort((a,b)=>a-b);
    return sorted.length?sorted[Math.floor(sorted.length/2)]:0;
  }

  function trackImageFeaturePatches(reference,referenceWidth,referenceHeight,target,targetWidth,targetHeight,points,options={}){
    const referenceRadius=options.referenceRadius||24,searchRadius=options.searchRadius||Math.max(24,referenceRadius*3);
    const sourceFeatures=detectImageFeatures(reference,referenceWidth,referenceHeight),targetFeatures=detectImageFeatures(target,targetWidth,targetHeight);
    const matches=matchImageFeatures(sourceFeatures,targetFeatures),tracked={},statusByPoint={},confidenceByPoint={};
    const unresolved={};
    for(const [id,source] of Object.entries(points||{})){
      const referencePoint={x:source.referenceX??source.x,y:source.referenceY??source.y};
      const local=matches.filter(match=>dist(match.source,referencePoint)<=referenceRadius&&dist(match.target,source)<=searchRadius+referenceRadius);
      const estimates=local.map(match=>({x:match.target.x-(match.source.x-referencePoint.x),y:match.target.y-(match.source.y-referencePoint.y)}));
      const targetX=median(estimates.map(estimate=>estimate.x)),targetY=median(estimates.map(estimate=>estimate.y));
      const consistent=estimates.filter(estimate=>Math.hypot(estimate.x-targetX,estimate.y-targetY)<=Math.max(4,referenceRadius*.35));
      const residual=consistent.length?median(consistent.map(estimate=>Math.hypot(estimate.x-targetX,estimate.y-targetY))):Infinity;
      if(consistent.length>=2&&residual<=Math.max(4,referenceRadius*.35)){
        tracked[id]={...source,x:targetX,y:targetY,confidence:Math.min(1,.55+consistent.length*.08-residual*.02),featureMatches:consistent.length,id};
        statusByPoint[id]=consistent.length>=3?'tracked':'low-confidence';
        confidenceByPoint[id]=tracked[id].confidence;
      }else unresolved[id]=source;
    }
    if(Object.keys(unresolved).length){
      const fallback=trackImagePatches(reference,referenceWidth,referenceHeight,target,targetWidth,targetHeight,unresolved,options);
      for(const [id,point] of Object.entries(fallback.points))if(!tracked[id]){tracked[id]={...point,featureFallback:true};statusByPoint[id]='tracked';confidenceByPoint[id]=point.confidence;}
      for(const [id,status] of Object.entries(fallback.statusByPoint))if(!statusByPoint[id]){statusByPoint[id]=status;confidenceByPoint[id]=fallback.confidenceByPoint?.[id]||0;}
    }
    return {points:tracked,statusByPoint,confidenceByPoint,featureMatches:matches.length};
  }

  function fitImageFeatureTransform(sourceRgba,sourceWidth,sourceHeight,targetRgba,targetWidth,targetHeight,options={}){
    const source=detectImageFeatures(sourceRgba,sourceWidth,sourceHeight),target=detectImageFeatures(targetRgba,targetWidth,targetHeight);
    const matches=matchImageFeatures(source,target);
    if(matches.length<6)throw new Error(`图像特征不足（参考图 ${source.length}，Spine 画布 ${target.length}，有效匹配 ${matches.length}）`);
    let seed=matches.length*7919+sourceWidth*17+targetHeight;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const threshold=options.inlierThreshold||Math.max(3,Math.min(targetWidth,targetHeight)*.012);
    const iterations=options.iterations||1800;
    let best={inliers:[],error:Infinity,scale:0,offsetX:0,offsetY:0};
    const classify=(scale,offsetX,offsetY)=>{
      const inliers=[];let error=0;
      for(const match of matches){const dx=match.source.x*scale+offsetX-match.target.x,dy=match.source.y*scale+offsetY-match.target.y,distance=Math.hypot(dx,dy);if(distance<=threshold){inliers.push(match);error+=distance*distance;}}
      return {inliers,error};
    };
    for(let iteration=0;iteration<iterations;iteration++){
      const first=Math.floor(random()*matches.length),second=Math.floor(random()*matches.length);
      if(first===second)continue;
      const a=matches[first],b=matches[second],sourceDistance=Math.hypot(a.source.x-b.source.x,a.source.y-b.source.y),targetDistance=Math.hypot(a.target.x-b.target.x,a.target.y-b.target.y);
      if(sourceDistance<12||targetDistance<4)continue;
      const scale=targetDistance/sourceDistance;
      if(scale<.015||scale>20)continue;
      const offsetX=a.target.x-a.source.x*scale,offsetY=a.target.y-a.source.y*scale,result=classify(scale,offsetX,offsetY);
      if(result.inliers.length>best.inliers.length||(result.inliers.length===best.inliers.length&&result.error<best.error))best={...result,scale,offsetX,offsetY};
    }
    if(best.inliers.length<6)throw new Error(`特征匹配不稳定（${matches.length} 个匹配，仅 ${best.inliers.length} 个一致）`);
    for(let pass=0;pass<3;pass++){
      const inliers=best.inliers,n=inliers.length;
      const sourceMean=inliers.reduce((sum,item)=>({x:sum.x+item.source.x/n,y:sum.y+item.source.y/n}),{x:0,y:0});
      const targetMean=inliers.reduce((sum,item)=>({x:sum.x+item.target.x/n,y:sum.y+item.target.y/n}),{x:0,y:0});
      let numerator=0,denominator=0;
      for(const item of inliers){const sx=item.source.x-sourceMean.x,sy=item.source.y-sourceMean.y,tx=item.target.x-targetMean.x,ty=item.target.y-targetMean.y;numerator+=sx*tx+sy*ty;denominator+=sx*sx+sy*sy;}
      const scale=numerator/Math.max(1e-9,denominator),offsetX=targetMean.x-scale*sourceMean.x,offsetY=targetMean.y-scale*sourceMean.y,result=classify(scale,offsetX,offsetY);
      best={...result,scale,offsetX,offsetY};
    }
    return {scale:best.scale,offsetX:best.offsetX,offsetY:best.offsetY,matches:matches.length,inliers:best.inliers.length,inlierRatio:best.inliers.length/matches.length,meanError:Math.sqrt(best.error/Math.max(1,best.inliers.length))};
  }

export { detectGreenMarkers, matchMarkers, trackFrame, trackImagePatches, trackImageFeaturePatches, fitImageFeatureTransform };





