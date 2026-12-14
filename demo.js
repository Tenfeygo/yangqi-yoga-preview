const icons={
 add:'M12 4v16M4 12h16',
 orbit:'M2 17c4 1 18-6 20-10s-9 0-14 3C-2 16 2 19 10 16c7-2 12-7 10-9M13 2v8M9 6h8',
 sunrise:'M2 18h20M4 15a8 8 0 0 1 16 0M12 2v2M2 5l2 2m18-2-2 2M6 21h12',
 mat:'M5 4h14a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H6a3 3 0 1 1 0-6h12a3 3 0 1 1-3 3c0-1.6 1.3-3 3-3M3 16V6a2 2 0 0 1 2-2M7 8h6',
 passes:'M3 8V6a2 2 0 0 1 2-2h12M3 11a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3ZM15 11v6m-3-3h6',
 stream:'M8 4h8q5 0 5 5v6q0 5-5 5H8q-5 0-5-5V9q0-5 5-5ZM10 9l5 3-5 3Z',
 pen:'M10 4H7Q3 4 3 8v9q0 4 4 4h9q4 0 4-4v-3M8 16l1-4L19 2l3 3-10 10Z',

 close:'M6 6l12 12M6 18L18 6',
 photoAdd:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6M10 8.4a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0Z',
 movieAdd:'M4 5h10q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM16 10l6-4v12l-6-4Z',
 circle:'M11 4a9 8 0 1 0 1 16l6 1-1-3a9 8 0 0 0-6-14ZM8 11h.5m3 0h.5m3 0h.5',
 chat:'M4 4h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-9l-5 3v-3H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM7 9h10m-10 4h6',
 heart:'M12 21 3.5 12a5.7 5.7 0 0 1 8.5-7 5.7 5.7 0 0 1 8.5 7Z',
 write:'M13 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M9 15l1-4 9-9 3 3-9 9Z',
 arrow:'M4 12h16m-6-6 6 6-6 6',right:'M9 5l7 7-7 7',back:'M16 4l-8 8 8 8',
 home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 courses:'M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1ZM12 6v14M6 9l3 .4M6 12.5l3 .4',
 clock:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 7v5l3 2',
 practice:'M12 20Q2 19 2 9q9 1 10 11Zm0 0Q22 19 22 9q-9 1-10 11ZM7.5 9Q8 6 12 2q4 4 4.5 7',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-11 3 5 2.5-5 2.5Z',
 teacher:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2q0-5 8-5 3 0 4 1m-1 4 2 2 5-6',
 bag:'M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4',
 user:'M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM4 21q0-6 8-6t8 6Z',
 play:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM10 8.4l5.5 3.6-5.5 3.6Z',
 help:'M4 14V11a8 8 0 0 1 16 0v6q0 4-6 4M4 11h3v7H4q-2 0-2-2v-3q0-2 2-2Zm16 0h-3v6h3q2 0 2-2v-2q0-2-2-2ZM12 21h2',
 order:'M5 3h14v18l-3-2-4 2-4-2-3 2ZM9 8h6m-6 5h4',
 live:'M2 9v6m5-9v12m5-15v18m5-15v12m5-9v6',
 check:'M4 12l5 5L20 6',
 triangle:'M6 3L21 12 6 21Z',
 down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 checked:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12l3 3 7-7',
 switcher:'M3 8h17l-4-4m5 12H4l4 4',
 sun:'M2 15c6 0 9-6 17-5M3 18c6 0 10-7 19-5M5 20c5 0 9-7 17-4M5 11a7 7 0 0 1 14-3M12 21q5-3 8-2'
};
if(typeof module!=='undefined')module.exports=icons

;
(function(){
const terms=['立冬','小雪','大雪','冬至','小寒','大寒']
const winter=['归根复命','暖阳舒展','深度修复','极点新生','御寒养阳','封藏之极']
const practice=['下肢暖身与腰腹舒展','双腿舒展与放松','从足底到肩颈','脊柱开合与呼吸','脚到腰的流动','稳定体式与冥想']
const courses=[
 {name:'冬藏归元',tag:'21 天瑜伽伴学营',type:'节气课',image:'hero',cover:'winter',subtitle:'二十四节气瑜伽 · 冬季篇',desc:'从立冬到大寒，围绕六个冬日节气，先跟杨淇老师学体式和呼吸，再跟着带练课复习。21 天里可以在同修圈打卡，留下练习中的疑问。',lessons:terms.flatMap((t,i)=>[t+' · '+winter[i],'带练 · '+practice[i]]),photos:['quiet','yoga','air','wide','balance','stretch','camp','hero','sun','seat','winter','quiet']},
 {name:'五行功',tag:'五行经络瑜伽',type:'会员系列',image:'master',desc:'从站姿到连贯动作，认识五行功的练习节奏。一节看示范，一节跟着练。',lessons:['站姿与身体重心','动作串联','完整跟练']},
 {name:'正位瑜伽',tag:'基础体式练习',type:'会员系列',image:'stretch',desc:'通过站姿、坐姿与侧向伸展，观察体式中身体不同部位的位置。',lessons:['从站姿开始','坐姿与重心','侧伸展的细节','串联复习']},
 {name:'气道智慧呼吸',tag:'呼吸觉察',type:'会员系列',image:'air',desc:'从安静的坐姿开始，观察自然呼吸，体会呼吸和体式如何配合。',lessons:['安静坐一会儿','观察呼吸节奏','呼吸与体式']},
 {name:'情志疗愈',tag:'唱诵与冥想',type:'会员系列',image:'quiet',desc:'将唱诵和冥想放到日常，给自己留一段安静的练习时间。',lessons:['静坐准备','听见声音','晚间冥想']},
 {name:'氧气厨房',tag:'四季蔬食',type:'会员系列',image:'sky',desc:'从一份立冬食谱出发，看看杨淇老师的蔬食厨房。',lessons:['立冬 · 彩虹藜麦饭','我的日常蔬食搭配']}
]
const schedule=[
 ['19:30','冬日练习答疑',0,'studio'],['07:30','清晨五行功',1,'master'],['19:30','坐姿与呼吸',3,'air'],
 ['19:30','冬至前的脊柱开合',0,'hero'],['07:30','站姿与平衡',2,'stretch'],['09:00','立冬彩虹藜麦饭',5,'sky'],['20:00','周日晚间静坐',4,'quiet']
]
const posts=[
 {who:'杨淇老师',teacher:true,date:'今天 09:00',text:'今晚七点半在视频号见。最近大家练到哪一节了？把想问的动作写在下面，我会挑几个在直播里讲。',image:'studio',cid:0,live:true,likes:26,comments:[['晓禾','想再听听小雪这一节的腿部伸展。'],['桂圆','老师，今晚会讲呼吸怎么配合吗？']]},
 {who:'春和',date:'今天 08:12',text:'今天是第 6 天。以前一打开视频就想跟上所有动作，今天把同一段看了两次，终于跟上节奏了。',cid:0,lesson:3,likes:9,comments:[['小满','我也在练这一讲，一起坚持呀。']]},
 {who:'南枝',date:'昨天 21:06',text:'把练习时间留在下班后。今天跟完第一讲，想问问大家习惯早上练还是晚上练？',cid:3,lesson:0,likes:5,comments:[]},
 {who:'杨淇老师',teacher:true,date:'周六 16:20',text:'翻到一张大家一起练习的照片。从教室到各自的家里，我们还可以在这里互相看见。欢迎来分享你的第一篇练习日记。',image:'classroom',cid:2,likes:38,comments:[]}
]
const reviews=[
 {cid:0,who:'小满',score:5,text:'一节讲解配一节带练，第二天可以直接打开带练的那一讲。',date:'12 月 12 日'},
 {cid:0,who:'秋月',score:4,text:'课表按节气排得很清楚。希望回看时能多几个动作分段。',date:'12 月 10 日'},
 {cid:3,who:'南枝',score:5,text:'我把第一节放在晚饭后听，喜欢这段安静的时间。',date:'12 月 9 日'}
]
const data={courses,schedule,posts,reviews}
if(typeof module!=='undefined')module.exports=data
else window.qiData=data
})();

;
(function(){
const D=typeof window!=='undefined'&&window.qiData||require('./data')
const scenes=['新学员','找不到课','继续上课','直播中','老师工作台']
const tabs=[['home','home','发现'],['school','play','我的课'],['circle','circle','同修圈'],['store','bag','好物'],['me','user','我的']]
const labels={trials:'精选试看',peer:'同修主页',courseFeed:'课程交流',myReviews:'我的点评',home:'五行经络瑜伽',catalog:'全部课程',member:'优选会员体验月卡',teacher:'杨淇老师',course:'课程详情',school:'我的课',lesson:'录播课',sample:'课程试看',live:'直播课表',schedule:'直播详情',room:'视频号直播',bookings:'我的预约',replay:'往期回放',circle:'同修圈',post:'动态详情',compose:'写动态',review:'课程点评',reply:'写评论',studio:'老师工作台',create:'新建课程',upload:'添加课节',me:'我的',help:'帮助与客服',consult:'联系客服',switch:'演示场景',find:'手机号领课',none:'查找结果',found:'领取成功',join:'确认报名',success:'报名成功',orders:'我的订单',courseOrder:'课程订单',store:'好物',product:'商品详情',paid:'订单详情',cart:'确认订单'}
const days=['一','二','三','四','五','六','日'],schedule=D.schedule
const at=i=>'12 月 '+(14+i)+' 日　周'+days[i]+' '+schedule[i][0]
const stamp=t=>Math.floor(t/60)+':'+('0'+Math.floor(t%60)).slice(-2)
const goods=[
 {img:'mat',name:'棉麻随行瑜伽垫',variant:'苔绿色',spec:'183 × 61 cm',unit:'张',price:168,description:'卷起后系上随垫附赠的同色背带，方便收纳和携带。'},
 {img:'blocks',name:'软木瑜伽砖',variant:'原木色',spec:'两块装',unit:'组',price:78,description:'天然软木纹理，边角做了圆弧处理。每组两块，可配合站姿和坐姿练习。'},
 {img:'strap',name:'纯棉伸展带',variant:'米白色',spec:'长 240 cm',unit:'条',price:39,description:'双环扣可调节长度，收起来只有手掌大小。适合放进随身练习包。'}
]
const copy=x=>JSON.parse(JSON.stringify(x))
const mine=(s,i)=>Object.prototype.hasOwnProperty.call(s.library,i)
const owned=s=>Object.keys(s.library).map(Number)
const position=(s,i)=>s.progress[i]||(s.progress[i]={idx:0,times:{},done:{}})
const bookings=s=>schedule.map((_,i)=>i).filter(i=>s.reserved[i])
const byTeacher=s=>s.mode==='teacher'
const memberIds=s=>s.courses.map((c,j)=>c.type==='会员系列'?j:-1).filter(i=>i>=0)
function demo(scene=0){
 const active=scene===2||scene===3,miss=scene===1
 const s={scene,hideClaim:false,hero:0,current:miss?'find':active?'school':scene===4?'studio':'home',history:[],courses:copy(D.courses),library:active?{0:'外部平台',3:'外部平台'}:{},progress:{},cid:0,latest:0,day:0,live:scene===3,reserved:{},filter:'全部',cat:'全部',section:0,teacherTab:0,feed:0,pid:0,posts:copy(D.posts),reviews:copy(D.reviews),mode:scene===4?'teacher':'student',files:[],picking:-2,score:0,body:'',subject:'',keyword:'',pic:'',media:'',filename:'',attach:0,chosen:0,faq:-1,order:0,purchases:[],item:0,qty:1,phone:miss?'13900000000':'13800000000',sent:'',code:'',error:'',membership:false,follow:false}
 if(active){s.progress[0]={idx:2,times:{2:18},done:{0:true,1:true}};position(s,3).times[0]=11}
 if(miss)s.history=[{page:'home',offset:0}]
 return s
}
function input(s,id,val){
 s.error=''
 if(['phone','code'].includes(id)){
  s[id]=val.replace(/\D/g,'').slice(0,id==='phone'?11:6)
  if(id==='phone'){s.code='';s.sent=''}
 }else if(['subject','body','keyword'].includes(id))s[id]=val.slice(0,id==='body'?400:36)
}
function progress(s,j,t,id=s.cid){
 if(s.current==='lesson'&&id===s.cid&&j===position(s,id).idx&&Number.isFinite(t)&&t>0)position(s,id).times[j]=t
}
function end(s,j,id=s.cid){
 if(s.current==='lesson'&&s.cid===id&&position(s,id).idx===j){const p=position(s,id);p.done[j]=true;p.times[j]=0}
}
function act(s,a,offset=0){
 const out={toast:'',offset:0},stay=()=>{out.offset=offset},say=t=>{stay();out.toast=t}
 const keys=['cid','section','day','pid','teacherTab','feed','cat','filter','keyword','order','item','qty','joinMember']
 function next(page,changes={}){const prev={page:s.current,offset};keys.forEach(k=>prev[k]=s[k]);s.history.push(prev);Object.assign(s,changes,{current:page})}
 function root(page,changes={}){Object.assign(s,changes,{history:[],current:page})}
 function back(){const prev=s.history.pop();if(!prev)return root('home')
  s.current=prev.page;out.offset=prev.offset;keys.forEach(k=>{if(prev[k]!=null)s[k]=prev[k]})}
 const [k,v]=a.split(':'),n=Number(v),i=s.cid,c=s.courses[i],p=position(s,i)
 const own=mine(s,i),active=owned(s).length>0
 function clear(){Object.assign(s,{files:[],picking:-2,body:'',subject:'',pic:'',score:0,media:'',filename:'',error:''})}
 function study(j){
  if(!own){if(!j)next('sample');else say('领课或报名后可观看这一讲');return}
  p.idx=j;s.latest=i
  if(s.current==='lesson')return
  if(['found','success'].includes(s.current))root('school')
  next('lesson')
 }
 if(/^scene[0-4]$/.test(a)){
  const j=Number(a.slice(-1))
  if(j===4){s.mode='teacher';root('studio')}
  else Object.assign(s,demo(j))
 }else if(tabs.some(x=>x[0]===a)){root(a,{day:0,feed:0,cid:a==='home'?0:s.latest,section:0})}
 else switch(k){
  case 'back':
   if(s.picking!==-2){s.picking=-2;stay();break}
   if(s.current==='find'&&s.sent){s.sent=s.code=s.error='';break}
   if(s.current==='compose')clear()
   back();break
  case 'switch':if(s.current==='switch')back();else next('switch');break
  case 'student':s.mode='student';if(s.scene===4)s.scene=0;root('home');break
  case 'studio':s.mode='teacher';root('studio');break
  case 'catalog':next(k,{keyword:'',cat:'全部'});break
  case 'search':case 'reset':if(k==='reset')s.keyword='';break
  case 'cat':s.cat=v;break
  case 'trial':next('sample',{cid:n});break
  case 'open':next('course',{cid:n,section:0});break
  case 'outline':next('course',{cid:n,section:1});break
  case 'section':s.section=n;out.offset=Math.min(offset,290);break
  case 'teachTab':s.teacherTab=n;out.offset=Math.min(offset,285);break
  case 'teacher':next(k,{teacherTab:0});break
  case 'follow':s.follow=!s.follow;say(s.follow?'已关注杨淇老师':'已取消关注');break
  case 'resume':next('lesson',{cid:n});s.latest=n;break
  case 'begin':
   if(!['found','success'].includes(s.current)||!mine(s,n))break
   root('school',{cid:n,latest:n,day:0,section:0})
   next('lesson')
   break
  case 'lesson':study(p.idx);break
  case 'start':study(n);break
  case 'finish':end(s,p.idx);if(p.idx+1<c.lessons.length)p.idx++;else root('school');break
  case 'join':next(k,{joinMember:c.type==='会员系列'});break
  case 'joinCard':next('join',{joinMember:true,cid:memberIds(s)[0]});break
  case 'buy':
   if(s.joinMember){s.membership=true;memberIds(s).forEach(j=>{if(!mine(s,j))s.library[j]='优选会员体验月卡'})}
   else s.library[i]='小程序报名'
   s.latest=i;root('success');break
  case 'find':s.sent=s.code=s.error='';next('find');break
  case 'send':
   if(!['13800000000','13900000000'].includes(s.phone))s.error='请选用演示号码，无需输入真实手机号。'
   else {s.sent=s.phone;s.code='246810';s.error=''}break
  case 'verify':
   if(s.sent!==s.phone||!s.sent)s.error='请先获取模拟验证码。'
   else if(s.code!=='246810')s.error='验证码不正确，演示码为 246810。'
   else if(s.phone!=='13800000000')next('none')
   else{const ids=[0,3].filter(j=>!mine(s,j));ids.forEach(j=>s.library[j]='外部平台')
    if(!ids.length){root('school');out.toast='订单已同步'}else{s.claimed=ids;s.latest=ids[0];root('found',{cid:s.latest})}}
   break
  case 'retry':s.sent=s.code=s.error='';if(s.current==='none')back();else if(s.current!=='find')next('find');break
  case 'date':s.day=n;stay();break
  case 'appointment':next(!n&&s.live?'room':'schedule',{day:n});break
  case 'live':next('live',{day:0});break
  case 'book':
   if(!active){next('find');break}
   s.reserved[s.day]=!s.reserved[s.day];say(s.reserved[s.day]?'已预约 '+at(s.day):'已取消预约');break
  case 'channel':say('演示已到达视频号跳转步骤，未连接真实直播');break
  case 'peer':next('peer',{pid:n});break
  case 'courseFeed':next('courseFeed',{cid:n});break
  case 'myPosts':root('circle',{feed:3});break
  case 'reviewCourse':next('course',{cid:n,section:2});break
  case 'feed':s.feed=n;break
  case 'post':next('post',{pid:n});break
  case 'like':{const post=s.posts[n];post.liked=!post.liked;post.likes+=post.liked?1:-1;stay();break}
  case 'reply':clear();next('reply',{pid:n});break
  case 'checkin':case 'announce':
   if(k==='checkin'&&!active){next('find');break}
   if(k==='announce'&&!byTeacher(s)){say('请先进入老师工作台');break}
   clear();s.asTeacher=k==='announce';s.attach=v!=null?n:(s.asTeacher?-1:s.latest);s.chosen=s.attach>=0?position(s,s.attach).idx:0
   next('compose');break
  case 'hideClaim':s.hideClaim=true;stay();break
  case 'hero':s.hero=(n+3)%3;stay();break
  case 'addMedia':s.picking=-3;stay();break
  case 'pickCourse':s.picking=-1;stay();break
  case 'pickClass':if(mine(s,n))s.picking=n;stay();break
  case 'takeLesson':
   if(mine(s,s.picking)&&s.courses[s.picking].lessons[n]){s.attach=s.picking;s.chosen=n;s.picking=-2}stay();break
  case 'addImage':case 'addVideo':case 'dismiss':s.picking=-2;stay();break
  case 'dropFile':s.files.splice(n,1);stay();break
  case 'attach':s.picking=-2;s.attach=n;s.chosen=n>=0?position(s,n).idx:0;stay();break
  case 'choose':s.chosen=n;stay();break
  case 'pic':s.pic=v;stay();break
  case 'review':if(!own){say('学员领课后可以写点评');break}
   clear();{const old=s.reviews.find(x=>x.cid===i&&x.mine);if(old){s.body=old.text;s.score=old.score}}next(k);break
  case 'score':s.score=n;stay();break
  case 'publish':{
   const text=s.body.trim()
   if(!text&&!(s.current==='compose'&&(s.files.length||s.pic))){say(s.current==='compose'?'写点感受，或添加图片、视频':'请先写一点内容');break}
   if(s.current==='review'){
    if(!s.score){say('请为课程打分');break}
    s.reviews=s.reviews.filter(x=>x.cid!==i||!x.mine)
    s.reviews.unshift({who:'我',mine:true,cid:i,text,score:s.score,date:'刚刚'})
    back();s.section=2;out.offset=0;out.toast='已保存课程点评';break
   }
   if(s.current==='reply'){
    s.posts[s.pid].comments.push([byTeacher(s)?'杨淇老师':'我',text]);const postId=s.pid
    back();if(s.current!=='post')next('post',{pid:postId});out.toast='评论已发布';out.offset=0;break
   }
   if(s.current==='compose'){
    const t=s.asTeacher
    s.posts.push({who:t?'杨淇老师':'我',teacher:t,mine:!t,text,cid:s.attach,lesson:t?null:s.chosen,image:s.pic,files:s.files,likes:0,comments:[],date:'刚刚',fresh:true})
    clear();root('circle',{feed:0});out.toast=t?'老师动态已发布':'已打卡，分享至同修圈'
   }break
  }
  case 'create':case 'upload':if(!byTeacher(s))break;clear();s.pic='studio';next(k,{cid:k==='upload'?n:i});break
  case 'saveCourse':{
   if(!byTeacher(s))break
   const title=s.subject.trim()
   if(!title){say(s.current==='create'?'请填写课程名':'请填写课节名');break}
   if(s.current==='create'){
    if(s.courses.some(x=>x.name===title)){say('已有同名课程，请换一个名称');break}
    s.courses.push({name:title,type:'新课',tag:'杨淇老师新课',image:s.pic,desc:s.body.trim()||'杨淇老师的最新课程。',lessons:['第一讲'],videos:[s.media]})
    root('studio',{cid:s.courses.length-1})
   }else if(s.current==='upload'){if(!c.videos)c.videos=[];c.videos[c.lessons.length]=s.media;c.lessons.push(title);root('studio')}
   out.toast='已在本次演示中上架';break
  }
  case 'sku':next('product',{item:n,qty:1});break
  case 'plus':case 'minus':s.qty=Math.max(1,Math.min(9,s.qty+(k==='plus'?1:-1)));stay();break
  case 'place':s.purchases.unshift({item:s.item,qty:s.qty,no:s.purchases.length+1});root('store');next('paid',{order:0});break
  case 'receipt':next('paid',{order:n});break
  case 'orders':if(s.current==='paid')root('me');next('orders',{filter:'全部'});break
  case 'filter':s.filter=v;break
  case 'courseOrder':next(k,{cid:n});break
  case 'faq':s.faq=s.faq===n?-1:n;stay();break
  case 'help':s.faq=-1;next(k);break
  default:if(labels[a])next(a)
 }
 return out
}
const maxFiles=9
const api={maxFiles,scenes,labels,days,schedule,at,goods,tabs,position,mine,memberIds,owned,bookings,stamp,demo,act,input,progress,end}
if(typeof module!=='undefined')module.exports=api
else window.yogaFlow=api
})();

;
(function(){
/* Screen definitions shared by the browser demo and the WeChat renderer. */
const F=typeof window==='undefined'||!window.yogaFlow?require('./flow'):window.yogaFlow
const {labels,scenes,tabs,position,mine,owned,memberIds,schedule,bookings,days,course,goods,at,stamp,booked}=F
const txt=(cls,value)=>({type:'text',cls,value:String(value)})
const pic=(img,cls)=>({type:'photo',cls,img})
const ico=(icon,cls='')=>({type:'icon',cls,icon})
const node=(type,cls,go,nodes)=>({type,cls,go,nodes:nodes.filter(Boolean)})
const group=(cls,...kids)=>node('group',cls,'',kids)
const btn=(go,cls,...kids)=>node('button',cls,go,kids)
const small=t=>txt('subtext',t),title=t=>txt('headline',t),note=t=>txt('note',t)
const line=(t,a,n)=>group('hline',txt('section-title',t),a&&btn(a,'more',txt('',n),ico('right','tiny')))
const pad=(...children)=>group('pad',...children)
const main=(a,t)=>btn(a,'cta',txt('',t))
const under=(a,t)=>btn(a,'under',txt('',t))
const dock=(a,t,alt,altText)=>group('dock',btn('help','support',ico('help'),txt('','客服')),alt&&btn(alt,'ghost',txt('',altText)),main(a,t))
const item=(a,t,h='',icon='')=>btn(a,'list-item',icon&&ico(icon,'leading'),txt('flex1',t),h&&txt('meta',h),ico('right','tiny'))
const pair=(t,v,strong=false)=>group('pair',txt('meta',t),txt(strong?'sum':'value',v))
const media=(a,img,t,d,tail='')=>btn(a,'media',pic(img,'thumb'),group('flex1',txt('bold',t),small(d)),tail?txt('tail',tail):ico('right','tiny'))
const tutor=()=>btn('teacher','tutor',pic('face','portrait'),group('flex1',txt('bold','杨淇老师'),small('五行经络瑜伽创始人')),txt('meta','老师介绍'),ico('right','tiny'))
const banner=(img,t,d,extra='')=>group('banner '+extra,pic(img,'full'),group('fade',title(t),txt('caption',d)))
const outline=(go,t)=>btn(go,'outline',txt('outline-label',t))
const separator=()=>group('divider')
const field=(id,value,placeholder,multi=false)=>({type:'entry',cls:multi?'essay':'entry',id,value,placeholder,multi})
const chips=(k,values,active,cls='segments')=>group(cls,...values.map(([id,label])=>({...btn(k+':'+id,'segment'+(id===active?' active':''),txt('',label)),pressed:id===active})))
const options=(k,names,active,cls)=>chips(k,names.map((v,i)=>[i,v]),active,cls)
const dot=(name)=>txt('monogram',name[0])
const rating=n=>'★'.repeat(n)+'☆'.repeat(5-n)
const footerBtn=(a,t)=>group('dock',main(a,t))
const faqs=[
 ['其他平台买的课怎么找？','用购买时预留的手机号验证。订单同步需要一点时间，请勿重复购买。','retry','重新查找'],
 ['在哪里看直播？','在课表预约场次。开播后，从「我的课」前往视频号。演示版本不会打开真实直播。','live','去看课表'],
 ['月卡如何使用？','体验月卡有效期为一个自然月，购买后请联系助教激活。线下沙龙以各地同修组织档期为准。','member','月卡详情'],
 ['如何给课程写点评？','进入已购课程，在「点评」里写下评分和感受。每门课可以修改自己的点评。','school','查看我的课'],
 ['在哪里查看订单？','在「我的订单」里可以分别查看课程和商品。','orders','查看订单']
]
function screen(s){
 const page=s.current,i=s.cid,cs=s.courses,c=cs[i],p=position(s,i),t=p.times[p.idx]||0
 const ownedIds=owned(s),own=mine(s,i),active=ownedIds.length>0,admin=s.mode==='teacher',all=cs.map((_,j)=>j).reverse()
 const d=s.day,[time,topic,sessionCourse,poster]=schedule[d],on=s.live&&d===0,b=bookings(s)
 const rows=[],footer=[],put=(...xs)=>rows.push(...xs.filter(Boolean))
 const price=(n,cls='price')=>txt(cls,'¥'+n),sku=goods[s.item],purchase=s.purchases[s.order]
 const paidInfo=(product,q)=>pad(pair('商品金额','¥'+q*product.price),pair('运费','免运费'),pair('合计','¥'+q*product.price,true))
 const find=item('find','其他平台已购买？','手机号领课'),help=item('help','帮助与客服','','help')
 const courseRow=(j,tail='',go='open:'+j)=>media(go,cs[j].image,cs[j].name,cs[j].tag+' · '+cs[j].lessons.length+' 讲',tail||(mine(s,j)?'已加入':''))
 const dates=group('days',...days.map((day,j)=>({...btn('date:'+j,'date'+(d===j?' chosen':''),txt('weekday',j?day:'今'),txt('daynum',14+j)),pressed:d===j})))
 const appointment='appointment:'+d
 const session=group('session',btn(appointment,'hour',txt('hour-title',on?'直播中':time),txt('duration','30 分钟')),btn(appointment,'which',txt('bold',topic),txt('duration','杨淇老师 · 视频号直播')),outline(on||!active?appointment:'book',on?'进入':s.reserved[d]?'已预约':'预约'))
 const week=group('week',line(page==='live'?'12 月 · 直播安排':'直播课表',page==='live'?'bookings':'live',page==='live'?'我的预约':'全部直播'),dates,session)
 const number=j=>String(j+1).padStart(2,'0')
 const lecture=(l,j)=>{
  const state=!own?(j?'':'免费试看'):page==='lesson'&&j===p.idx?'正在练':p.done[j]?'已练完':p.times[j]?'续练 '+stamp(p.times[j]):j===p.idx?'接着练':''
  return btn('start:'+j,'lecture'+(own&&p.idx===j?' selected':''),txt('ordinal',number(j)),txt('flex1',l),state&&txt('lessonState',state))
 }
 const chapters=()=>{
  const rows=[]
  if(!own)rows.push(txt('listHint','首讲可试看，报名或领课后可学习全部课节。'))
  for(let j=0;j<c.lessons.length;j++){
   if(i===0&&j<12){
    const [season,name]=c.lessons[j].split(' · ')
    rows.push(group('season',pic(c.photos[j],'seasonPhoto'),group('flex1',txt('seasonTitle',season),
     lecture(name,j),lecture(c.lessons[j+1],j+1))))
    j++
   }else rows.push(group('singleLecture',lecture(c.lessons[j],j)))
  }
  return group('syllabus',...rows)
 }
 const attachments=(files,origin='draft')=>{
  const editing=origin==='draft',cells=files.map((f,k)=>{
   const video=f.type==='video',label=(video?'视频':'图片')+(k+1)
   return group('cell',
    {...btn('preview:'+origin+':'+k,'seeFile',{type:'attachment',kind:f.type,src:f.src,thumb:f.thumb||''},
     video&&group('timecode',ico('triangle','miniPlay'),txt('',f.duration?stamp(f.duration):'视频'))),label:'预览'+label},
    editing&&{...btn('dropFile:'+k,'removeFile',ico('close')),label:'移除'+label})
  })
  if(editing&&files.length<F.maxFiles)cells.push(group('cell addCell',
   {...btn('addMedia','addFile',ico('add'),txt('',files.length?files.length+' / '+F.maxFiles:'图片 / 视频')),label:'添加图片或视频'}))
  return group('attachments '+(editing?'draft':files.length===1?'solo':files.length===2?'duet':''),...cells)
 }
 let picker=null
 if(page==='compose'&&s.picking===-3){
  picker={head:[group('sheetHead',txt('bold',s.asTeacher?'添加到动态':'添加到打卡'),{...btn('dismiss','dismiss',ico('close')),label:'关闭'})],list:[
   btn('addImage','sourceItem',ico('photoAdd'),txt('flex1','选择图片'),ico('right','tiny')),
   btn('addVideo','sourceItem',ico('movieAdd'),txt('flex1','选择视频'),ico('right','tiny'))]}
 }else if(page==='compose'&&s.picking!==-2){
  const k=s.picking,course=cs[k],index=position(s,k===-1?i:k).idx
  const head=group('sheetHead',k===-1?txt('bold','选择课程'):btn('pickCourse','sheetBack',ico('switcher'),txt('','换课')),
   k!==-1&&txt('sheetName',course.name),{...btn('dismiss','dismiss',ico('close')),label:'关闭'})
  const list=k===-1?[
    ...(s.asTeacher?[item('attach:-1','不关联课程')]:[]),
    ...(s.asTeacher?all:ownedIds).map(j=>media((s.asTeacher?'attach:':'pickClass:')+j,cs[j].image,cs[j].name,cs[j].lessons.length+' 讲',j===s.attach?'当前':''))]:
   course.lessons.map((lesson,j)=>{
    const current=s.attach===k&&s.chosen===j
    return {...btn('takeLesson:'+j,'pickLesson'+(current?' selected':''),txt('ordinal',number(j)),txt('flex1',lesson),current?ico('check'):j===index&&(Object.keys(position(s,k).times).length||Object.keys(position(s,k).done).length)?txt('meta','最近练习'):null),pressed:current}
   })
  picker={head:[head],list}
 }
 const rv=s.reviews.filter(r=>r.cid===i)
 const ownReview=rv.find(r=>r.mine)
 const richPost=(post,j,detail=false)=>{
  const linked=cs[post.cid],isT=post.teacher
  const head=group('byline',isT?pic('face','portrait'):dot(post.who),group('flex1',txt('bold',post.mine&&admin?'同修学员':post.who),small(post.date+(post.fresh?(post.mine?'  ·  我的打卡':''):'  ·  示例'))),page!=='peer'&&ico('right','tiny'))
  const body=[post.text&&txt('postbody',post.text),post.image&&pic(post.image,'postphoto')]
  return group('post',page==='peer'?head:btn(isT?'teacher':'peer:'+j,'author',head),body.some(Boolean)&&(detail?group('read',...body):btn('post:'+j,'read',...body)),
   post.files&&post.files.length>0&&attachments(post.files,j),
   linked&&btn('open:'+post.cid,'postLink',ico('courses'),txt('flex1',linked.name+(post.lesson!=null?'　·　'+linked.lessons[post.lesson]:'')),ico('right','tiny')),
   group('actions',post.live&&under('appointment:0',s.live?'进入直播':'查看直播'),group('flex1'),btn('like:'+j,'react'+(post.liked?' liked':''),ico('heart'),txt('',post.likes)),btn((detail?'reply:':'post:')+j,'react',ico('chat'),txt('',detail?'写评论':post.comments.length||'评论'))))
 }
 const feed=s.posts.map((_,j)=>j).sort((a,b)=>s.posts[b].fresh?(s.posts[a].fresh?b-a:1):s.posts[a].fresh?-1:a-b)
 const posts=ids=>ids.length?ids.map(j=>richPost(s.posts[j],j)):[pad(note('这里还没有动态。'))]
 const teacherIds=feed.filter(j=>s.posts[j].teacher)
 const photos=(list)=>group('gallery',...list.map(img=>({...btn('pic:'+img,'pick'+(s.pic===img?' picked':''),pic(img,'full')),label:'选用照片 '+img,pressed:s.pic===img})))
 const shelf=(ids,video=false)=>node('rail','rail','',ids.map(j=>{
  const c=cs[j]
  return btn((video?'trial:':'open:')+j,'posterCard'+(video?' movieCard':''),
   group('posterArt',pic(video&&j===0?'wide':c.cover||c.image,'full'),
   video?group('roundPlay',ico('triangle','miniPlay')):txt('posterInfo',c.lessons.length+' 讲')),
   txt('posterCaption',video?c.lessons[0]:c.name),!video&&txt('posterSub',c.tag))
 }))
 const mini=group('tabbar',...tabs.map(([a,id,label])=>({...btn(a,'tab'+(page===a?' current':''),ico(id),txt('tab-name',label)),current:a===page})))
 const guest=page==='home'&&!active&&!admin&&!s.hideClaim
 if(tabs.some(tab=>tab[0]===page)){
  if(guest)footer.push(group('claim',
   {...btn('hideClaim','claimClose',ico('close')),label:'关闭登录提示'},
   txt('flex1','登录后，同步已购课程'),btn('find','claimAction',txt('claimLabel','登录'))))
  footer.push(mini)
 }
 let navTitle=labels[page]
 switch(page){
 case 'home':{
  const slides=[[0,'hero','二十四节气瑜伽 · 冬季篇'],[3,'quiet','从呼吸开始'],[2,'stretch','基础体式练习']]
  const [id,img,kicker]=slides[s.hero],featured=cs[id],y=position(s,id),access=mine(s,id)
  put(group('mainShot',{...btn('open:'+id,'heroTap',pic(img,'full')),label:featured.name+'课程介绍'},
   group('heroBottom',group('intro'+(featured.name.length>5?' smallTitle':''),group('heroKicker',ico('sunrise'),txt('eyebrow',kicker)),txt('intro-title',featured.name),
    txt('caption','杨淇老师  ·  '+(id?featured.lessons.length+' 讲':featured.tag))),
    btn(access?'resume:'+id:id?'trial:'+id:'sample','try',group('tryBg',ico('triangle','miniPlay'),txt('',access?y.times[y.idx]?'续练':'上课':'试看')))),
   group('dots',...slides.map(([id],index)=>({...btn('hero:'+index,'dotHit'+(index===s.hero?' dotActive':''),group('dotBar')),pressed:index===s.hero,label:'切换到'+cs[id].name})))),
   group('shortcuts homeShort',...[[ 'catalog','mat','全部课程'],['member','passes','体验月卡'],['live','stream','视频号直播'],[admin?'announce':'checkin','pen',admin?'发动态':'去打卡']].map(([a,id,l])=>btn(a,'quick',group('quickArt '+id,ico(id)),txt('',l)))),
   active&&week,
   group('shelf',line('杨淇的课','catalog','全部课程'),shelf([0,...all.filter(j=>j>5),3,1,2,4,5])),
   group('shelf',line('精选试看','trials','查看更多'),shelf([2,0,4,1,3],true)),!active&&week,pad(line('老师近况','teacher','老师主页')),
   ...posts(teacherIds.slice(0,1)),pad(line('练习好物','store','去逛逛'),media('sku:0','mat',goods[0].name,'苔绿色 · 含背带','¥168')))
  break
 }
 case 'trials':
  put(pad(...[2,0,4,1,3,5,...all.filter(j=>j>5)].map(j=>media('trial:'+j,cs[j].image,cs[j].lessons[0],cs[j].name,'试看'))));break
 case 'catalog':{
  let ids=[...all.filter(j=>j>5),0,...memberIds(s)]
  ids=ids.filter(j=>(s.cat==='全部'||cs[j].type===s.cat)&&[cs[j].name,cs[j].tag,cs[j].subtitle,...cs[j].lessons].join(' ').includes(s.keyword.trim()))
  put(group('searchRow',field('keyword',s.keyword,'搜课程或课节'),under('search','搜索')),
   chips('cat',['全部','节气课','会员系列',cs.length>6&&'新课'].filter(Boolean).map(x=>[x,x]),s.cat),
   pad(!s.keyword&&s.cat==='全部'&&btn('member','memberAd',pic('studio','full'),group('fade',txt('bold','优选会员体验月卡'),txt('caption','系列课程　/　社群伴学　/　线下沙龙'))),
    ...ids.map(j=>courseRow(j)),!ids.length&&note('没有匹配的课，换个关键词或分类试试。'),s.keyword&&under('reset','清除搜索')))
  break
 }
 case 'member':
  put(banner('studio','优选会员体验月卡','五行经络瑜伽　·　1 个自然月','shortCover'),
   pad(line('月卡权益'),note('五行经络瑜伽系列课程、专属 VIP 社群伴学和同修线下沙龙。线下沙龙以各地同修组织档期为准。'),
   small('购买后联系助教老师激活使用。以下课节为会员课程方向的演示编排。'),line('五个课程方向'),...memberIds(s).map(j=>courseRow(j))))
  footer.push(s.membership?dock('school','查看我的课'):dock('joinCard','体验月卡报名','find','已购买'));break
 case 'teacher':
  put(banner('face','杨淇','五行经络瑜伽创始人　·　20 余年瑜伽教学经验','teacher-cover'),
   options('teachTab',['老师动态','跟她练','关于老师'],s.teacherTab),
   ...(s.teacherTab===0?posts(teacherIds):s.teacherTab===1?[pad(line('我的课程','live','直播课表'),...[0,...all.filter(j=>j!==0)].map(j=>courseRow(j)))]:[pad(line('从课堂到日常'),note('杨淇老师创立五行经络瑜伽，编著《五行经络瑜伽理论教材》。她将中国传统文化与瑜伽练习结合，课程涵盖五行功、正位瑜伽、气道智慧呼吸、情志疗愈和氧气厨房。'),pic('classroom','feature'),line('教学经历'),note('曾任中印瑜伽大会荣誉导师、“一带一路”国际瑜伽大会特邀导师。'),pic('talk','feature'),line('练习影像'),pic('city','feature'))]))
  footer.push(group('dock',btn('follow','ghost',txt('',s.follow?'已关注':'关注老师')),main('live','查看直播安排')));break
 case 'course':{
  put(banner(c.cover||c.image,c.name,c.tag+'　·　'+c.lessons.length+' 讲','shortCover'),pad(tutor()),
   options('section',['介绍','目录 '+c.lessons.length,'点评 '+rv.length],s.section))
  if(!s.section)put(pad(
   i===0?group('story',txt('storyKicker','二十四节气瑜伽　/　冬季篇'),txt('storyTitle','从立冬，练到大寒'),
    note('冬天的六个节气，每个节气两讲。先跟杨淇老师学体式和呼吸，再由助教带着练一遍。'),
    btn('start:0','opening',pic('wide','full'),group('openingText',ico('play'),txt('',own?'回到第一讲':'试看第一讲'),txt('firstTitle','立冬 · 归根复命'))),
    txt('storyTitle','一起练的 21 天'),note('练完一讲，就来同修圈打个卡。遇到拿不准的动作，可以拍下来提问，老师会集中答疑。伴学结束后，录播仍可永久回看。')):
    group('story',txt('storyTitle',c.subtitle||c.name),note(c.desc),pic(c.image,'feature')),
   btn('section:1','list-item',txt('flex1','查看课程目录'),txt('meta',c.lessons.length+' 讲'),ico('right','tiny')),
   item('courseFeed:'+i,'这门课的同修圈','查看交流','circle'),
   c.type==='会员系列'&&item('member','优选会员体验月卡','查看权益'),!own&&find))
  if(s.section===1)put(pad(chapters()))
  if(s.section===2)put(pad(line(rv.length?(rv.reduce((a,r)=>a+r.score,0)/rv.length).toFixed(1)+' 分':'课程点评',own?'review':'',ownReview?'修改点评':'写点评'),!own&&small('领课或报名后可写点评'),...rv.map(r=>group('review',group('horizontal',txt('bold',r.who),txt('stars',rating(r.score))),txt('postbody',r.text),small(r.date+(r.mine?'':'　·　示例点评')))),!rv.length&&note('还没有点评，练完后可以来写第一条。')))
  footer.push(own?dock('lesson',t?'继续练习　'+stamp(t):'进入课程','checkin:'+i,'打卡'):dock('join',c.type==='会员系列'?'体验月卡':'报名课程','sample','免费试看'));break
 }
 case 'school':{
  if(!active){put(banner('air','从这里开始练习','已在其他平台购课？用购课手机号同步。','empty-cover'),pad(main('find','领取已购课程'),item('catalog','先看看课程','免费试看'),help));break}
  const j=s.latest,q=position(s,j),recent=cs[j],last=q.times[q.idx],now=s.live
  put(btn(now?'room':'resume:'+j,'study',pic(now?'studio':(recent.photos||[])[q.idx]||recent.image,'full'),
    group('studyFade',txt('studyLabel',now?'视频号直播中':recent.name+'   /   第 '+(q.idx+1)+' 讲'),title(now?schedule[0][1]:recent.lessons[q.idx]),
     group('studyAction',ico('triangle','miniPlay'),txt('',now?'去视频号看直播':last?'继续练习  '+stamp(last):'开始练习')))),
   group('short',btn('live','upcoming',ico('calendar','leading'),txt('flex1',b.length?'已预约 '+b.length+' 场直播':'今晚 19:30　冬日练习答疑'),txt('meta','课表'),ico('right','tiny'))),separator(),
   pad(line('我的课程 · '+ownedIds.length,'find','同步订单'),...ownedIds.map(j=>courseRow(j,'已练 '+Object.keys(position(s,j).done).length+' 讲','outline:'+j)),item('circle','同修圈','去交流','circle'),help));break
 }
 case 'lesson':case 'sample':case 'replay':{
  const lesson=page==='lesson',trial=page==='sample',j=lesson?p.idx:0,video=page!=='replay'&&c.videos&&c.videos[j]||''
  put({type:'video',time:lesson?t:0,lesson:lesson?j:-1,cid:i,src:video},
   pad(txt('accent',lesson?c.name+'　·　第 '+(j+1)+' 讲':trial?'免费试看　·　'+c.name:'回放示例　·　12 月 12 日'),
    title(page==='replay'?'冬日练习答疑':c.lessons[j]),small(video?'本地视频 · 仅本次演示可用':'杨淇老师　·　45 秒配乐封面演示，未接正式课片'),
    lesson&&group('actionRow',under('open:'+i,'课程介绍'),under('review','写课程点评'),under('courseFeed:'+i,'本课交流')),
    lesson&&line('课程目录'),lesson&&chapters(),trial&&tutor(),trial&&!own&&find,page==='replay'&&item('live','直播课表')))
  footer.push(lesson?dock('finish',j===c.lessons.length-1?'完成本节，回到我的课':'完成本节，练下一讲','checkin:'+i,'打卡'):trial?dock('open:'+i,'查看完整课程'):dock('school','回到我的课'));break
 }
 case 'live':
  put(week,pad(line('往期回放'),btn('replay','replayPoster',pic('studio','full'),group('fade',txt('replayTitle','冬日练习答疑'),txt('caption','杨淇老师　·　12 月 12 日')),ico('play','filmPlay')),tutor(),small('本周场次与回放均为演示安排。')));break
 case 'schedule':
  put(banner(poster,topic,'杨淇老师　·　视频号直播','shortCover'),pad(txt('storyTitle',at(d)),note('和杨淇老师一起练 30 分钟。'+(s.reserved[d]?'你已预约这场直播。':active?'预约后，可在「我的课」找到这场直播。':'用购课手机号领课后就能预约。')+'回放以当场安排为准。'),line('跟这门课一起练'),courseRow(sessionCourse),item('bookings','我的预约'),small('开播后通过视频号观看。本场为演示排期。')))
  footer.push(dock('book',active?s.reserved[d]?'取消预约':'预约本场':'领课后预约'));break
 case 'bookings':
  put(pad(line('已预约 '+b.length+' 场','live','查看课表'),...b.map(j=>media('appointment:'+j,schedule[j][3],schedule[j][1],at(j))),!b.length&&note('暂无预约，可以从直播课表选择时间。'),main('live','去看直播课表')));break
 case 'room':
  put(banner('studio',schedule[0][1],'杨淇老师　·　直播中','shortCover'),pad(line('前往微信视频号'),note(s.hasChannel?'将在微信视频号内查看杨淇老师的直播。':'直播将在视频号中观看。当前为跳转演示，暂未绑定真实直播间。'),main('channel',s.hasChannel?'进入视频号直播':'模拟打开视频号直播'),item('open:0','本场关联课程','冬藏归元'),item('school','返回我的课')));break
 case 'peer':{
  const person=s.posts[s.pid],entries=feed.filter(j=>s.posts[j].who===person.who&&!s.posts[j].teacher)
  const publicIds=[...new Set(entries.map(j=>s.posts[j].cid))]
  const name=person.mine?(admin?'同修学员':'我'):person.who
  put(group('identity',group('byline',dot(name),group('flex1',title(name),small('公开打卡 '+entries.length+' 条　·　涉及 '+publicIds.length+' 门课程')))),
   pad(line('打卡过的课程'),...publicIds.map(j=>courseRow(j,'查看课程')),small('这里只显示打卡时主动分享的课程。')),separator(),...posts(entries))
  break
 }
 case 'courseFeed':{
  const ids=feed.filter(j=>s.posts[j].cid===i)
  put(pad(courseRow(i),line('本课交流 · '+ids.length,'circle','全部动态')),separator(),...posts(ids))
  footer.push(footerBtn(admin?'announce:'+i:own?'checkin:'+i:'open:'+i,admin?'发布本课动态':own?'本课打卡':'查看课程'))
  break
 }
 case 'circle':{
  const ids=feed.filter(j=>[true,s.posts[j].teacher,!s.posts[j].teacher,s.posts[j].mine][s.feed])
  put(options('feed',['全部','杨淇老师','学员打卡','我的'],s.feed),
   group('writebar',admin?under('student','切回学员视角'):group('flex1',txt('bold',active?'今天练了吗？':'和同学一起练'),small(active?cs[s.latest].name+' · '+cs[s.latest].lessons[position(s,s.latest).idx]:'领课后即可分享练习')),
    btn(admin?'announce':'checkin','publishBtn',ico('add'),txt('',admin?'发动态':'去打卡'))),
   ...posts(ids),admin&&pad(item('studio','老师工作台')));break
 }
 case 'post':{
  const post=s.posts[s.pid]
  put(richPost(post,s.pid,true),pad(line('评论 '+post.comments.length),...post.comments.slice().reverse().map(([name,text])=>group('comment',dot(name),group('flex1',txt('bold',admin&&name==='我'?'同修学员':name),txt('postbody',text)))),!post.comments.length&&note('还没有评论，来聊聊你的练习吧。')))
  footer.push(footerBtn('reply:'+s.pid,admin?'以老师身份回复':'写评论'));break
 }
 case 'compose':{
  const a=s.asTeacher,linked=cs[s.attach]
  navTitle=a?'发布老师动态':'练习打卡'
  put(group('journal',
   field('body',s.body,a?'分享最近的课堂消息…':'记录今天的练习感受…',true),
   attachments(s.files),
   btn(a?'pickCourse':'pickClass:'+s.attach,'currentLesson',linked?pic((linked.photos||[])[s.chosen]||linked.image,'lessonThumb'):ico('courses','leading'),
    group('flex1',txt('bold',linked?linked.name:'关联课程'),small(a?'老师动态 · 可选':('第 '+(s.chosen+1)+' 讲　'+linked.lessons[s.chosen]))),
    txt('changeLabel',linked?'更换':'选择'),ico('right','tiny')),
   a&&line('课堂照片','pic:','取消选用'),a&&photos(['studio','talk','classroom','air'])))
  footer.push(group('journalDock',group('sharing',ico('circle'),group('',txt('bold','分享到同修圈'),small('仅本次演示可见'))),main('publish',a?'发布动态':'发布打卡')));break
 }
 case 'review':
  put(pad(courseRow(i),line('这门课怎么样？'),group('rating',...[1,2,3,4,5].map(j=>({...btn('score:'+j,'star'+(s.score>=j?' filled':''),txt('',s.score>=j?'★':'☆')),label:j+'分',pressed:j===s.score}))),
   field('body',s.body,'哪一节最有帮助？有什么改进建议？',true),small('点评将显示在本门课程下，仅本次演示可见。')))
  footer.push(footerBtn('publish',ownReview?'保存修改':'发布点评'));break
 case 'reply':
  put(pad(line('回复 '+s.posts[s.pid].who),s.posts[s.pid].text?note(s.posts[s.pid].text):small('图片或视频动态'),field('body',s.body,'写下你的评论…',true),small('当前身份 · '+(admin?'杨淇老师（演示）':'学员'))))
  footer.push(footerBtn('publish','发表评论'));break
 case 'studio':
  put(pad(group('byline',pic('face','portrait'),group('flex1',txt('bold','杨淇老师'),small('老师工作台 · 演示身份')),under('student','切回学员')),
   main('announce','发布老师动态'),item('circle','同修圈','查看与回复','circle'),line('课程管理','create','新建课程'),
   ...all.map(j=>media('upload:'+j,cs[j].image,cs[j].name,cs[j].lessons.length+' 讲','添加课节')),small('仅本次演示有效。切回学员可查看新课与动态。')));break
 case 'create':case 'upload':{
  const add=page==='upload'
  put(pad(line(add?c.name:'课程名称'),field('subject',s.subject,add?'填写新课节名称':'例如，春日舒展'),!add&&field('body',s.body,'课程介绍',true),
   !add&&line('选择课程封面'),!add&&photos(['studio','master','quiet','air']),line(add?'课节视频':'第一讲视频'),
   btn('pickVideo','pickVideo',ico('play'),txt('',s.filename||'选择本地视频')),small('仅在本次演示内播放，不上传服务器。未选择时使用 45 秒示意片。')))
  footer.push(footerBtn('saveCourse',add?'发布新课节':'上架课程'));break
 }
 case 'me':{
  const j=s.latest,q=position(s,j),checks=s.posts.filter(x=>x.mine).length
  put(group('identity',group('horizontal',ico('sun','avatar'),group('flex1',title(admin?'杨淇老师':active?'同修学员':'欢迎来练习'),small(admin?'老师演示身份':active?'五行经络瑜伽':'用购课手机号同步订单')),btn('help','headHelp',ico('help'),txt('','客服'))),
   admin?main('studio','进入老师工作台'):active?group('stats',...[[ownedIds.length,'已购课程','school'],[b.length,'直播预约','bookings'],[checks,'我的打卡','myPosts'],[s.reviews.filter(r=>r.mine).length,'我的点评','myReviews']].map(([v,n,a])=>btn(a,'stat',txt('num',v),small(n)))):main('find','领取已购课程')),
   active&&pad(line('最近练习'),media('resume:'+j,cs[j].image,cs[j].lessons[q.idx],cs[j].name+(q.times[q.idx]?'　'+stamp(q.times[q.idx]):''),'继续练习')),
   pad(group('shortcuts profileLinks',...[['orders','order','我的订单'],['bookings','calendar','直播预约'],['find','courses','同步课程'],['member','practice','会员月卡']].map(([a,k,l])=>btn(a,'quick',ico(k),txt('',l)))),
    item('teacher','杨淇老师',s.follow?'已关注':'查看主页','teacher'),!active&&item('myPosts','我的打卡',checks+' 条','circle'),!active&&item('myReviews','我的点评','','write'),help,item('switch','演示场景',admin?'老师工作台':scenes[s.scene],'switcher')))
  break
 }
 case 'myReviews':{
  const rs=s.reviews.filter(x=>x.mine)
  put(pad(...rs.map(r=>media('reviewCourse:'+r.cid,cs[r.cid].image,cs[r.cid].name,r.text,r.score+' 分')),!rs.length&&note('还没有点评，在课程详情中可以写下感受。'),main('school','查看我的课')));break
 }
 case 'join':
  put(pad(line('报名信息'),s.joinMember?media('member','studio','优选会员体验月卡','1 个自然月 · 需联系助教激活'):courseRow(i),find,line('学习安排'),note(s.joinMember?'包含五个系列方向和专属社群伴学。本次演示模拟已激活状态。':c.desc),small('本页为模拟报名，未设置正式售价，不会扣款。')))
  footer.push(dock('buy','确认模拟报名'));break
 case 'found':case 'success':{
  const found=page==='found',ids=found?s.claimed:s.joinMember?memberIds(s):[i]
  navTitle=''
  put(group('received'+(ids.length>2?' collection':ids.length===1?' singleCourse':''),
   group('receiptIntro',group('receiptSeal',ico('check')),txt('receiptTitle',found?'领取成功':'报名成功'),
    txt('receiptDetail',ids.length+' 门课已加入「我的课」'),!found&&small('模拟报名，未产生扣费')),
   ...ids.map(j=>{
    const course=cs[j],q=position(s,j),at=q.idx,resume=at>0||q.times[at]||q.done[at]
    return group('receivedCourse',
     btn('outline:'+j,'receivedCover',pic(course.cover||course.image,'full'),
      group('coverCaption',txt('receivedTitle',course.name),group('lessonCount',txt('','共 '+course.lessons.length+' 讲'),ico('right','tiny')))),
     {...btn('begin:'+j,'beginClass',txt('lessonTag',resume?'继续练习':'第一讲'),txt('flex1',course.lessons[at]),group('beginPlay',ico('triangle','miniPlay'))),
       label:(resume?'继续练习':'播放第一讲')+'，'+course.name+'，'+course.lessons[at]})
   }),
   btn('school','allReceived',txt('','查看我的课'),ico('right','tiny'))))
  break
 }
 case 'store':
  put(btn('sku:0','shopHero',pic('mat','full'),group('fade',title('棉麻随行瑜伽垫'),txt('caption','苔绿色　·　含同色背带　　¥168')),ico('arrow','shopGo')),
   pad(line('练习辅具','orders','我的订单'),group('goods',...goods.slice(1).map((x,k)=>btn('sku:'+(k+1),'good',pic(x.img,'square'),txt('product-name',x.name),small(x.variant+' · '+x.spec),price(x.price,'price-sm')))),item('help','商品咨询','','help'),small('商品与标价仅为示例')));break
 case 'find':case 'none':{
  const missing=page==='none',sent=!!s.sent,number=s.phone.slice(0,3)+' **** '+s.phone.slice(-4)
  navTitle=missing?'查找结果':sent?'验证手机号':'手机号领课'
  put(group('welcomePhoto',pic(missing?'classroom':sent?'quiet':'wide','full')),
   group('verification',txt('storyTitle',missing?'暂时没有找到课程':sent?'确认是你的号码':'把买过的课领回来'),
    note(missing?'没有查到 '+number+' 的订单。刚买的课可能还在同步，稍后再查就好。':sent?'请确认 '+number+' 的 6 位验证码。':'验证下单手机号，课程会同步到「我的课」。'),
    missing?main('retry','换个手机号查找'):{type:'form'},
    !missing&&small(sent?'演示验证码已填好，无需接收短信。':'请使用预填的演示号码，不会发送短信。'),
    btn('help','quietHelp',ico('help'),txt('',missing?'请客服帮我找课':'换过号码？找客服'))))
  break
 }
 case 'product':
  put(pic(sku.img,'productShot'),pad(group('hline',title(sku.name),price(sku.price)),small(sku.variant+'　·　'+sku.spec),note(sku.description),
   group('qtyRow',txt('flex1','购买数量'),{...btn('minus','count',txt('','−')),disabled:s.qty===1,label:'减少一件'},txt('quantity',s.qty),{...btn('plus','count',txt('','＋')),disabled:s.qty===9,label:'增加一件'}),
   pair('配送','免运费'),item('orders','我的订单')))
  footer.push(dock('cart','立即选购　¥'+sku.price*s.qty));break
 case 'cart':case 'paid':{
  const paid=page==='paid',prod=paid?goods[purchase.item]:sku,q=paid?purchase.qty:s.qty
  put(pad(paid&&ico('checked','signalIcon'),paid&&title('已模拟下单'),paid&&note('订单 SY'+String(1000+purchase.no)+'　·　不会扣款或发货。'),
    line('收货信息'),txt('bold','陈同学　138 **** 0000'),small('上海市徐汇区　演示地址'),line('商品信息'),
    media(paid?'sku:'+purchase.item:'back',prod.img,prod.name,prod.variant+'　× '+q,'¥'+prod.price)),separator(),paidInfo(prod,q),
    !paid&&pad(small('以上为演示地址和订单，不会扣款或发货。')))
  footer.push(paid?dock('orders','查看我的订单'):dock('place','模拟下单 ¥'+sku.price*q));break
 }
 case 'orders':{
  const show=ownedIds.filter(j=>s.library[j]!=='优选会员体验月卡')
  const list=[]
  if(s.filter!=='商品'&&active)list.push(line('课程订单'),...show.map(j=>media('courseOrder:'+j,cs[j].image,cs[j].name,s.library[j],'已加入')),s.membership&&media('member','studio','优选会员体验月卡','演示权益','已激活'))
  if(s.filter!=='课程'&&s.purchases.length)list.push(line('商品订单'),...s.purchases.map((r,j)=>{const x=goods[r.item];return media('receipt:'+j,x.img,x.name,'模拟订单　× '+r.qty,'¥'+x.price*r.qty)}))
  put(chips('filter',['全部','课程','商品'].map(x=>[x,x]),s.filter),pad(...list,!list.length&&note('暂无相关订单'),!active&&find,help));break
 }
 case 'courseOrder':
  put(pad(title('已开课'),note(s.library[i]+'　·　已加入我的课'),courseRow(i),pair('课程内容',c.lessons.length+' 讲'),pair('订单来源',s.library[i]),main('school','进入我的课'),help));break
 case 'help':
  put(pad(title('需要什么帮助？'),note('选择遇到的问题，查看解决办法。'),...faqs.map(([q,answer,a,label],j)=>group('faq',
    {...btn('faq:'+j,'question',txt('flex1',q),ico(s.faq===j?'up':'down','tiny')),expanded:j===s.faq},
    s.faq===j&&group('answer',note(answer),under(a,label)))),note('核对订单时请准备好购买平台和订单信息，切勿提供短信验证码。')))
  footer.push(group('dock',main('consult','联系人工客服')));break
 case 'consult':
  put(pad(ico('help','signalIcon'),title('课程客服'),note('这里演示进入客服会话的最后一步。当前没有接入真人客服，也不会发送消息。'),main('back','返回帮助')));break
 case 'switch':
  put(pad(title('切换演示场景'),note('选择学员场景会重置记录。进入老师工作台可保留记录，发布后点「切回学员」。'),...scenes.map((n,j)=>item('scene'+j,n,j===(admin?4:s.scene)?'当前':''))))
 }
 if(guest)put(group('claimEnd'))
 return {rows,footer,picker,title:navTitle,canBack:s.history.length>0,home:page==='home',page}
}
if(typeof module!=='undefined')module.exports=screen
else window.yogaView=screen

})();

;
const gallery=[
 ['发现与课程',[
  ['home','发现',''],['shelves','课程与试看',''],['trials','精选试看','trials'],['teacher','杨淇老师','teacher'],['bio','关于老师','teacher teachTab:2'],['catalog','全部课程','catalog'],['member','优选会员体验月卡','member'],['course','冬藏归元','open:0'],['list','12 节目录','open:0 section:1'],['reviews','课程点评','scene2 open:0 section:2'],['review','写点评','scene2 open:0 section:2 review score:5'],['sample','课程试看','open:0 sample'],['join','模拟报名','open:0 join'],['success','报名成功','open:0 join buy']]],
 ['领课与学习',[
  ['empty','未领课','school'],['find','手机号领课','find'],['verify','验证码','find send'],['none','无订单','scene1 send verify'],['found','同步成功','find send verify'],['resume','我的课','scene2'],['lesson','练到一半','scene2 lesson'],['live','直播课表','scene2 live'],['schedule','预约场次','scene2 live date:3 appointment:3'],['bookings','我的预约','scene2 live date:3 book date:5 book bookings'],['onair','正在直播','scene3'],['room','视频号跳转演示','scene3 room'],['replay','回放示例','scene2 live replay']]],
 ['同修圈与教学',[
  ['circle','同修圈','scene2 circle'],['daily','学员打卡','scene2 circle feed:2'],['peer','同修主页','scene2 circle feed:2 peer:1'],['courseFeed','本课交流','scene2 open:0 courseFeed:0'],['compose','发布打卡','scene2 lesson checkin:0'],['mediaPicker','添加图片或视频','scene2 lesson checkin:0 addMedia'],['pick','更换练习课节','scene2 lesson checkin:0 pickClass:0'],['change','切换课程','scene2 lesson checkin:0 pickCourse'],['post','动态详情','scene2 circle post:0'],['reply','评论','scene2 circle post:0 reply:0'],['studio','老师工作台','scene4'],['announce','老师发布动态','scene4 announce pic:studio'],['create','新建课程','scene4 create'],['upload','追加视频课节','scene4 upload:0']]],
 ['好物与个人中心',[
  ['store','好物','store'],['product','商品详情','store sku:0'],['cart','确认订单','store sku:0 plus cart'],['paid','下单结果','store sku:0 plus cart place'],['me','我的','scene2 live date:3 book me'],['orders','我的订单','scene2 store sku:0 plus cart place orders'],['courseOrder','课程订单','scene2 me orders courseOrder:0'],['help','帮助与客服','me help faq:0'],['consult','咨询','me help consult'],['switch','演示身份','me switch']]]
]
if(typeof module!=='undefined')module.exports=gallery

;
const $=q=>document.querySelector(q)
const app=$('.phone'),view=$('#view'),nav=$('#nav'),header=$('header')
const flow=window.yogaFlow,makeScreen=window.yogaView
const pictures=new Proxy({},{get:(_,id)=>'weapp/img/'+id+'.jpg'})
const videoSrc='weapp/img/sample.mp4'
let s=flow.demo(),timer
function escapeText(value){
 return String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}
function icon(name,cls=''){
 return '<svg class="ico '+cls+'" aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>'
}
function button(key,cls,text,attrs=''){
 return '<button type="button" class="'+cls+'" data-a="'+key+'" '+attrs+'>'+text+'</button>'
}
function fields(){
 const sent=!!s.sent
 return '<form id="form"><div class="numberLine">'+(sent?'':'<span>+86</span>')+
 '<input id="'+(sent?'code':'phone')+'" aria-label="'+(sent?'验证码':'购课手机号')+'" inputmode="numeric" maxlength="'+(sent?6:11)+'" autocomplete="off" aria-describedby="error" value="'+(sent?s.code:s.phone)+'" placeholder="'+(sent?'6 位验证码':'购课手机号')+'">'+
 (sent?button('retry','under','修改号码'):'')+'</div><div class="error" id="error" role="alert">'+escapeText(s.error)+'</div>'+
 '<button class="cta" type="submit" '+(sent?'':'data-a="send"')+'>'+(sent?'验证并领课':'获取验证码')+'</button></form>'
}
function html(item){
 const {type,cls,go,nodes}=item
 switch(type){
  case 'text':return '<span class="'+cls+'">'+escapeText(item.value)+'</span>'
  case 'rail':return '<div class="rail">'+nodes.map(html).join('')+'</div>'
  case 'attachment':return item.kind==='video'?'<video class="full mediaStill" muted playsinline preload="metadata" src="'+escapeText(item.src)+'#t=0.05"></video>':'<img class="full mediaStill" alt="" src="'+escapeText(item.src)+'">'
  case 'photo':return '<img class="photo '+cls+'" src="'+pictures[item.img]+'" alt="">'
  case 'icon':return icon(item.icon,cls)
  case 'group':return '<div class="'+cls+'">'+nodes.map(html).join('')+'</div>'
  case 'button':{
   let attrs=item.label?'aria-label="'+item.label+'"':''
   if(item.disabled)attrs+=' disabled'
   if(item.current)attrs+=' aria-current="page"'
   for(const k of ['expanded','pressed'])if(item[k]!=null)attrs+=' aria-'+k+'="'+item[k]+'"'
   return button(go,cls,nodes.map(html).join(''),attrs)
  }
  case 'form':return fields()
  case 'entry':{
   const attrs=' class="'+cls+'" data-id="'+item.id+'" placeholder="'+item.placeholder+'" aria-label="'+item.placeholder+'" '
   return item.multi?'<textarea '+attrs+' maxlength="400">'+escapeText(item.value)+'</textarea>':'<input '+attrs+' maxlength="36" value="'+escapeText(item.value)+'">'
  }
  case 'video':return '<video class="film" controls playsinline src="'+(item.src||videoSrc)+'" aria-label="配乐示意短片" '+(item.loop?'loop muted':'')+'></video>'
 }
}
function toast(message){
 clearTimeout(timer);$('#toast').textContent=message||''
 if(message)timer=setTimeout(()=>$('#toast').textContent='',2100)
}
function navStyle(){
 header.classList.toggle('scrolled',view.scrollTop>70)
}
function render(offset=0){
 const m=makeScreen(s)
 app.dataset.view=m.page
 app.classList.toggle('immersive',['home','teacher','member','room','course','store','schedule','product'].includes(m.page))
 nav.innerHTML=(!m.title?button('home','back',icon('close'),'aria-label="关闭并回到首页"'):m.canBack?button('back','back',icon('back'),'aria-label="返回"'):'')+
  (m.home?'<span class="currentNav">精选</span>'+button('catalog','','课程')+button('teacher','','老师'):'<span class="barTitle">'+m.title+'</span>')
 $('.choices').innerHTML=flow.scenes.map((t,i)=>button('scene'+i,'choice',t,'aria-pressed="'+((s.mode==='teacher'?4:s.scene)===i)+'"')).join('')
 $('footer').innerHTML=m.footer.map(html).join('')
 view.innerHTML=m.rows.map(html).join('')
 view.scrollTop=offset
 navStyle()
 view.focus({preventScroll:true})
 for(const el of view.querySelectorAll('[data-id]')){
  el.oninput=()=>flow.input(s,el.dataset.id,el.value)
  el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&el.dataset.id==='keyword')dispatch('search')}
 }
 const form=$('#form')
 if(form){
  const id=s.sent?'code':'phone'
  $('#'+id).oninput=e=>{flow.input(s,id,e.target.value);e.target.value=s[id];$('#error').textContent=''}
  form.onsubmit=e=>{e.preventDefault();dispatch(s.sent?'verify':'send')}
 }
 showLayer(m.picker?'<div class="shade" data-a="dismiss"></div><div class="sheet" role="dialog" tabindex="-1" aria-label="选择练习" aria-modal="true">'+m.picker.head.map(html).join('')+'<div class="sheetScroll">'+m.picker.list.map(html).join('')+'</div></div>':'')
 if(m.picker)$('#layer [aria-pressed=true]')?.scrollIntoView({block:'nearest'})
 const v=$('video.film')
 if(v){
  const scene=s,record=m.rows[0]
  if(record.time)v.currentTime=record.time
  v.ontimeupdate=()=>{if(v.isConnected)flow.progress(scene,record.lesson,v.currentTime,record.cid)}
  v.onended=()=>{if(v.isConnected&&record.lesson>=0){flow.end(scene,record.lesson,record.cid);toast('本节已完成')}}
  v.play().catch(()=>{if(v.isConnected&&v.error)toast('视频暂时无法播放，请检查文件格式')})
 }
}
const layer=$('#layer')
let returnTo=null
function showLayer(markup){
 layer.hidden=!markup;layer.innerHTML=markup
 for(const el of [view,nav.parentElement,$('footer'),$('.choices')])el.inert=!!markup
 if(markup)layer.querySelector('.sheet,button')?.focus({preventScroll:true})
 else if(returnTo){document.querySelector('[data-a="'+returnTo+'"]')?.focus({preventScroll:true});returnTo=null}
}
function preview(a){
 const [,from,key]=a.split(':'),files=from==='draft'?s.files:s.posts[from].files,i=Number(key),f=files[i]
 if(!returnTo)returnTo=a
 const step=(step,arrow,label)=>button('preview:'+from+':'+((i+step+files.length)%files.length),'',icon(arrow),'aria-label="'+label+'"')
 showLayer('<div class="viewer" role="dialog" aria-label="媒体预览" aria-modal="true"><div class="viewerBar">'+button('closeViewer','',icon('close'),'aria-label="关闭预览"')+'<span>'+(i+1)+' / '+files.length+'</span></div>'+
  (f.type==='video'?'<video controls autoplay playsinline src="'+escapeText(f.src)+'"></video>':'<img src="'+escapeText(f.src)+'" alt="打卡照片">')+
  '<div class="viewerFoot">'+(files.length>1?step(-1,'back','上一项')+step(1,'right','下一项'):'')+'</div></div>')
}
function readFile(file,type){
 if(!file.type.startsWith(type+'/'))return Promise.resolve(null)
 return new Promise(resolve=>{
  const src=URL.createObjectURL(file),v=type==='video',el=v?document.createElement('video'):new Image()
  function done(ok){
   clearTimeout(timeout);el.onload=el.onloadedmetadata=el.onerror=null
   if(!ok)URL.revokeObjectURL(src)
   resolve(ok?{src,type,duration:v?Math.round(el.duration):0}:null)
  }
  const timeout=setTimeout(()=>done(false),12000)
  if(v){el.preload='metadata';el.onloadedmetadata=()=>done(el.videoWidth>0&&Number.isFinite(el.duration))}
  else el.onload=()=>done(true)
  el.onerror=()=>done(false);el.src=src
 })
}
function addFiles(type){
 const draft=s.files,remaining=flow.maxFiles-draft.length
 const input=document.createElement('input');input.type='file';input.accept=type+'/*';input.multiple=true
 input.onchange=async()=>{
  const items=Array.from(input.files)
  if(!items.length)return
  const results=await Promise.all(items.slice(0,remaining).map(f=>readFile(f,type)))
  const valid=results.filter(Boolean)
  if(draft!==s.files||s.current!=='compose'){release(valid);return}
  const spare=flow.maxFiles-draft.length
  release(valid.slice(spare));draft.push(...valid.slice(0,spare));render(view.scrollTop)
  if(valid.length<results.length)toast('部分文件无法读取，请换个格式')
  else if(items.length>remaining||valid.length>spare)toast('每条打卡最多添加 9 项')
 }
 input.click()
}
function release(files){for(const f of files)URL.revokeObjectURL(f.src)}
function releaseSession(){release(s.files);for(const p of s.posts)release(p.files||[])}
function dispatch(a){
 if(a==='closeViewer')return showLayer('')
 if(a.startsWith('preview:'))return preview(a)
 if(a==='addImage'||a==='addVideo'){s.picking=-2;showLayer('');return addFiles(a==='addImage'?'image':'video')}
 if(a.startsWith('dropFile:'))release([s.files[Number(a.split(':')[1])]])
 if(a==='back'&&s.current==='compose'&&s.picking===-2)release(s.files)
 if(/^scene[0-3]$/.test(a))releaseSession()
 if(s.picking===-2&&(a==='pickCourse'||a==='addMedia'||a.startsWith('pickClass:')))returnTo=a

 if(a==='pickVideo'){
  const input=document.createElement('input');input.type='file';input.accept='video/*'
  input.onchange=()=>{const f=input.files[0];if(f){if(s.media)URL.revokeObjectURL(s.media);s.media=URL.createObjectURL(f);s.filename=f.name;render(view.scrollTop)}}
  input.click();return
 }
 const v=$('video.film')
 if(v){flow.progress(s,flow.position(s,s.cid).idx,v.currentTime);v.pause()}
 const prev=s.current
 const change=flow.act(s,a,view.scrollTop)
 toast(change.toast);render(change.offset)
 if(s.current==='find'&&s.error){$('#'+(s.sent?'code':'phone')).focus()}
 else if(a==='send')$('#code')?.focus()
 else if(prev===s.current&&a!=='finish'&&a!=='search'&&!a.startsWith('hero:'))view.querySelector('[data-a="'+a+'"]')?.focus({preventScroll:true})
}
// Mouse dragging on horizontal shelves.
let startPoint=null
view.addEventListener('pointerdown',e=>{
 if(!e.target.closest('.heroTap')||e.button!==0)return
 startPoint={id:e.pointerId,x:e.clientX,y:e.clientY}
 e.target.closest('.heroTap').setPointerCapture(e.pointerId)
})
view.addEventListener('pointercancel',()=>startPoint=null)
view.addEventListener('pointerup',e=>{
 if(!startPoint||startPoint.id!==e.pointerId)return
 const dx=e.clientX-startPoint.x,dy=e.clientY-startPoint.y
 startPoint=null
 if(Math.abs(dx)>38&&Math.abs(dx)>1.4*Math.abs(dy)){
  e.preventDefault()
  dispatch('hero:'+(s.hero+(dx<0?1:-1)))
 }
})
let drag=null
view.addEventListener('pointerdown',e=>{
 const rail=e.target.closest('.rail')
 if(rail&&e.pointerType==='mouse'&&e.button===0)drag={rail,x:e.clientX,left:rail.scrollLeft}
})
view.addEventListener('dragstart',e=>{if(e.target.closest('.rail,.heroTap'))e.preventDefault()})
window.addEventListener('pointermove',e=>{
 if(!drag||!e.buttons)return
 const {rail,x,left}=drag
 if(!drag.active&&Math.abs(e.clientX-x)>6){
  rail.setPointerCapture(e.pointerId);rail.style.scrollSnapType='none';drag.active=true
 }
 if(drag.active)rail.scrollLeft=left+x-e.clientX
})
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>{
 if(drag?.active)drag.rail.style.scrollSnapType=''
 drag=null
})
document.addEventListener('click',e=>{const target=e.target.closest('[data-a]');if(target){e.preventDefault();dispatch(target.dataset.a)}})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!layer.hidden)dispatch($('.viewer')?'closeViewer':'dismiss');else if(s.history.length)dispatch('back')}})
view.addEventListener('scroll',navStyle)
function openPreview(){
 const page=gallery.flatMap(group=>group[1]).find(entry=>entry[0]===location.hash.slice(1))
 releaseSession();s=flow.demo()
 if(page&&page[2])for(const action of page[2].split(" "))flow.act(s,action)
 toast("");render()
 if(page?.[0]==='shelves'){view.scrollTop=$('.shelf').offsetTop-56;navStyle()}
}
window.addEventListener("hashchange",openPreview)
openPreview()
