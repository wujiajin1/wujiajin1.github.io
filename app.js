(() => {
'use strict';
const media = {
 'drawer-open': {caption:'抽屉与旋钮锁 · 打开状态',type:'模型渲染',image:true},
 'drawer-test': {caption:'拨片碰撞体修复前后 · 位移对照',type:'PhysX 回放'},
 'bottle-model': {caption:'饮料瓶 · 实拍、白模与正反面贴图',type:'建模过程',image:true},
 'bottle-test': {caption:'PiPER 抓取 · 三种瓶身模型对照',type:'仿真回放'},
 'robolab-scenes': {caption:'RoboLab · 四项单臂操作任务',type:'场景渲染',image:true},
 'catalog-materials': {caption:'柜体与沙发床 · 基础色与材质贴图',type:'SimAtlas',image:true},
 'robolab-test': {caption:'RoboLab · 五组资产的物理交互对照',type:'PhysX 回放'},
 'skydive-console': {caption:'AX211 控制台 · 拣货速览 0:42',type:'Skydive 录屏'},
 'skydive-console-full': {caption:'AX211 控制台 · 原速全程 4:29',type:'Skydive 录屏'},
 'three-views': {caption:'AX211 · 头部与左右腕相机同屏显示',type:'测试界面',image:true},
 'wrist-view': {caption:'左腕相机 · 调整前（左）与调整后（右）',type:'机位对照',image:true},
 'warehouse-items': {caption:'团队重建样例 · 24 款商品模型',type:'商品模型',image:true},
 'warehouse-racks': {caption:'团队重建样例 · 前置仓货架与商品陈列',type:'场景渲染',image:true},
 'scene-flow': {caption:'ManiSkill · 场景点级运动可视化',type:'仿真演示'},
 'object-flow': {caption:'ManiSkill · 物体几何与运动可视化',type:'仿真演示'},
 'sim2real-generated': {caption:'Cosmos · 真实感生成结果',type:'生成视频'},
 'sim2real-input': {caption:'ManiSkill · 原始仿真 RGB',type:'仿真输入'},
 'sim2real-depth': {caption:'同一轨迹 · 深度控制信号',type:'深度可视化'},
 'rdt-real2sim': {caption:'RDT · Real2Sim 与仿真数据扩增',type:'仿真演示'},
 'rdt-materials': {caption:'RDT · 场景材质与视觉条件变化',type:'图片对照',image:true},
 'rdt-segmentation': {caption:'RDT · 物体、机器人与背景分割',type:'分割可视化',image:true},
 "cosmos-rlbench-input": {"caption": "RLBench · 开洗衣机 · 原始仿真 RGB", "type": "仿真输入"},
 "cosmos-rlbench-control": {"caption": "RLBench · 开洗衣机 · 深度控制", "type": "深度控制可视化"},
 "cosmos-rlbench-generated": {"caption": "RLBench · 开洗衣机 · Cosmos 生成结果", "type": "生成视频"},
 "cosmos-robotwin-input": {"caption": "RoboTwin · 抓取滚筒 · 原始仿真 RGB", "type": "仿真输入"},
 "cosmos-robotwin-control": {"caption": "RoboTwin · 抓取滚筒 · 深度控制", "type": "深度控制可视化"},
 "cosmos-robotwin-generated": {"caption": "RoboTwin · 抓取滚筒 · Cosmos 生成结果", "type": "生成视频"},
 "cosmos-metaworld-input": {"caption": "MetaWorld · 关闭抽屉 · 原始仿真 RGB", "type": "仿真输入"},
 "cosmos-metaworld-control": {"caption": "MetaWorld · 关闭抽屉 · 深度控制", "type": "深度控制可视化"},
 "cosmos-metaworld-generated": {"caption": "MetaWorld · 关闭抽屉 · Cosmos 生成结果", "type": "生成视频"},
 "cosmos-robocasa-input": {"caption": "RoboCasa · 冰箱置物 · 原始仿真 RGB", "type": "仿真输入"},
 "cosmos-robocasa-control": {"caption": "RoboCasa · 冰箱置物 · 边缘控制", "type": "边缘控制可视化"},
 "cosmos-robocasa-generated": {"caption": "RoboCasa · 冰箱置物 · Cosmos 生成结果", "type": "生成视频"},
 "cosmos-metafold-input": {"caption": "MetaFold · 衣物操作 · 原始仿真 RGB", "type": "仿真输入"},
 "cosmos-metafold-control": {"caption": "MetaFold · 衣物操作 · 深度控制", "type": "深度控制可视化"},
 "cosmos-metafold-generated": {"caption": "MetaFold · 衣物操作 · Cosmos 生成结果", "type": "生成视频"},
 "cosmos-mikasa-input": {"caption": "Mikasa · 物体旋转 · 原始仿真 RGB", "type": "仿真输入"},
 "cosmos-mikasa-control": {"caption": "Mikasa · 物体旋转 · 深度控制", "type": "深度控制可视化"},
 "cosmos-mikasa-generated": {"caption": "Mikasa · 物体旋转 · Cosmos 生成结果", "type": "生成视频"}
};
const cosmosScenes = {
 "maniskill": {
  "label": "ManiSkill · 抓取",
  "generated": "sim2real-generated",
  "input": "sim2real-input",
  "control": "sim2real-depth",
  "controlLabel": "深度控制"
 },
 "rlbench": {
  "label": "RLBench · 开洗衣机",
  "controlLabel": "深度控制",
  "input": "cosmos-rlbench-input",
  "control": "cosmos-rlbench-control",
  "generated": "cosmos-rlbench-generated"
 },
 "robotwin": {
  "label": "RoboTwin · 抓取滚筒",
  "controlLabel": "深度控制",
  "input": "cosmos-robotwin-input",
  "control": "cosmos-robotwin-control",
  "generated": "cosmos-robotwin-generated"
 },
 "metaworld": {
  "label": "MetaWorld · 关闭抽屉",
  "controlLabel": "深度控制",
  "input": "cosmos-metaworld-input",
  "control": "cosmos-metaworld-control",
  "generated": "cosmos-metaworld-generated"
 },
 "robocasa": {
  "label": "RoboCasa · 冰箱置物",
  "controlLabel": "边缘控制",
  "input": "cosmos-robocasa-input",
  "control": "cosmos-robocasa-control",
  "generated": "cosmos-robocasa-generated"
 },
 "metafold": {
  "label": "MetaFold · 衣物操作",
  "controlLabel": "深度控制",
  "input": "cosmos-metafold-input",
  "control": "cosmos-metafold-control",
  "generated": "cosmos-metafold-generated"
 },
 "mikasa": {
  "label": "Mikasa · 物体旋转",
  "controlLabel": "深度控制",
  "input": "cosmos-mikasa-input",
  "control": "cosmos-mikasa-control",
  "generated": "cosmos-mikasa-generated"
 }
};
const root=document.documentElement;
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
const themeButtons=[...document.querySelectorAll('[data-theme-choice]')];
function applyTheme(choice){
 root.dataset.theme=choice;
 themeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===choice)));
 const dark=choice==='dark'||(choice==='system'&&systemTheme.matches);
 document.querySelector('meta[name="theme-color"]').content=dark?'#171c24':'#fcfcfd';
}
let preference='system';try{preference=localStorage.getItem('portfolio-theme')||'system';}catch{}
applyTheme(['system','light','dark'].includes(preference)?preference:'system');
themeButtons.forEach(b=>b.addEventListener('click',()=>{applyTheme(b.dataset.themeChoice);try{localStorage.setItem('portfolio-theme',b.dataset.themeChoice);}catch{}}));
systemTheme.addEventListener('change',()=>{if(root.dataset.theme==='system')applyTheme('system');});

const videos=[...document.querySelectorAll('video')];
const safePlay=v=>{const p=v.play();if(p)p.catch(()=>{});};
const pauseAll=()=>videos.forEach(v=>v.pause());
videos.forEach(v=>v.addEventListener('play',()=>videos.forEach(other=>{if(other!==v)other.pause();})));
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAll();});
const videoObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)entry.target.pause();}),{threshold:.05});
videos.filter(v=>v.id!=='dialog-video').forEach(v=>videoObserver.observe(v));

document.querySelectorAll('.project-visual').forEach(visual=>{
 const video=visual.querySelector('video'),shell=visual.querySelector('.video-shell');
 let picture=visual.querySelector('.gallery-image');
 if(!picture){
  picture=document.createElement('img');
  picture.className='gallery-image';
  picture.hidden=true;
  picture.alt='';
  shell.insertBefore(picture,shell.querySelector('.media-kind'));
 }
 shell.id=`stage-${video.id}`;
 visual.querySelectorAll('[data-media]').forEach(b=>b.setAttribute('aria-controls',shell.id));
 const caption=visual.querySelector('.media-caption>span');caption.setAttribute('aria-live','polite');
 const error=document.createElement('p');error.className='media-error';error.hidden=true;error.setAttribute('role','status');visual.append(error);
 const showError=()=>{error.textContent='素材暂时无法加载，请刷新页面后重试。';error.hidden=false;};
 video.addEventListener('error',()=>{if(!video.hidden)showError();});picture.addEventListener('error',()=>{if(!picture.hidden)showError();});
 picture.addEventListener('click',()=>visual.querySelector('[data-expand]').click());
 function selectMedia(button){
  const key=button.dataset.media,info=media[key];if(!info)return;
  video.pause();error.hidden=true;
  visual.querySelectorAll('[data-media]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  caption.textContent=info.caption;visual.querySelector('.media-kind').textContent=info.type;
  visual.querySelector('[data-expand]').setAttribute('aria-label',`放大${info.caption}`);
  video.hidden=Boolean(info.image);picture.hidden=!info.image;
  if(info.image){picture.alt=info.caption;picture.src=`assets/media/${key}.jpg`;}
  else {video.src=`assets/media/${key}.mp4`;video.poster=`assets/media/${key}.jpg`;video.setAttribute('aria-label',info.caption);video.load();safePlay(video);}
 }
 visual.querySelectorAll('[data-media]').forEach(button=>button.addEventListener('click',()=>selectMedia(button)));
 const sceneSelect=visual.querySelector('[data-scene-select]');
 if(sceneSelect)sceneSelect.addEventListener('change',()=>{
  const scene=cosmosScenes[sceneSelect.value];if(!scene)return;
  visual.querySelectorAll('[data-variant]').forEach(button=>{
   const variant=button.dataset.variant,key=scene[variant];
   button.hidden=!key;button.disabled=!key;button.dataset.media=key||'';
   if(variant==='control')button.textContent=scene.controlLabel||'控制条件';
  });
  selectMedia(visual.querySelector('[data-variant="generated"]'));
 });
});

const dialog=document.querySelector('#video-dialog'),dialogVideo=document.querySelector('#dialog-video'),dialogImage=document.querySelector('#dialog-image');
let lastFocus;
document.querySelectorAll('[data-expand]').forEach(button=>button.addEventListener('click',()=>{
 const original=document.getElementById(button.dataset.expand),visual=original.closest('.project-visual'),picture=visual.querySelector('.gallery-image');
 const isImage=!picture.hidden;lastFocus=button;pauseAll();
 const caption=visual.querySelector('.media-caption>span').textContent,type=visual.querySelector('.media-kind').textContent;
 document.querySelector('#dialog-title').textContent=caption;
 dialogVideo.hidden=isImage;dialogImage.hidden=!isImage;
 if(isImage){dialogImage.src=picture.src;dialogImage.alt=picture.alt;}
 else{dialogVideo.src=original.src||original.currentSrc||original.querySelector('source')?.src;dialogVideo.poster=original.poster;dialogVideo.setAttribute('aria-label',caption);}
 document.querySelector('#dialog-note').textContent=isImage?type:type==='生成视频'?'生成视频 · 用于观察视觉效果和几何保持。':type+' · 视频用于展示实验行为。';
 dialog.showModal();document.body.style.overflow='hidden';if(!isImage)safePlay(dialogVideo);
}));
document.querySelector('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{dialogVideo.pause();dialogVideo.removeAttribute('src');dialogVideo.load();dialogImage.removeAttribute('src');document.body.style.overflow='';lastFocus?.focus({preventScroll:true});});
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});

const links=[...document.querySelectorAll('.site-header nav a')],sections=links.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
let ticking=false;
function updateNav(){let current=sections[0];for(const section of sections)if(section.getBoundingClientRect().top<145)current=section;for(const link of links){if(link.hash==='#'+current.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateNav);}},{passive:true});
updateNav();
})();
