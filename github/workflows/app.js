const $ = (id) => document.getElementById(id);
const pages = ["chat","image","video","audio","vision","settings"];
const titles = {chat:"Assistant",image:"Image Studio",video:"Video Studio",audio:"Audio Studio",vision:"Vision Lab",settings:"Settings"};
const STORAGE_KEY = "nova_ai_01_messages";
let messages = [];
try { messages = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { messages = []; }

function saveMessages(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-100))); }
function showPage(name){
  pages.forEach(p => $("page-"+p)?.classList.toggle("active", p===name));
  document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b.dataset.page===name));
  $("topTitle").textContent = titles[name] || "Assistant";
  $("sidebar").classList.remove("open");
}
document.querySelectorAll(".nav").forEach(b => b.addEventListener("click",()=>showPage(b.dataset.page)));
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll(".quick").forEach(b=>b.addEventListener("click",()=>{ $("chatInput").value=b.dataset.prompt; sendMessage(); }));

function addBubble(role,text){
  const el=document.createElement("div");
  el.className="message "+role;
  el.textContent=text;
  $("messages").appendChild(el);
  el.scrollIntoView({behavior:"smooth",block:"end"});
}
function renderMessages(){
  $("messages").innerHTML="";
  messages.forEach(m=>addBubble(m.role,m.text));
  $("welcome").style.display=messages.length?"none":"block";
}
function demoReply(input){
  const q=input.toLowerCase();
  if(q.includes("image") || q.includes("picture") || q.includes("photo")) return "I can help prepare an image prompt. Open Image Studio to write your description. Important: image generation is not connected in NOVA 0.1 yet.";
  if(q.includes("video") || q.includes("film")) return "Let's plan your video! Open Video Studio to prepare a prompt, duration and aspect ratio. A real video-generation model still needs to be connected.";
  if(q.includes("who are you") || q.includes("what are you")) return "I'm NOVA AI, your locally running prototype interface. My current chat responses use simple demo logic, not a trained language model. We're building my model integrations next.";
  if(q.includes("hello") || q.includes("hi")) return "Hey! Welcome to NOVA AI. I'm the first prototype of your own multimodal AI platform. What would you like to build today?";
  if(q.includes("code") || q.includes("app")) return "I can help you plan an app or code feature. Tell me what you want to build and we'll break it into steps. A trained coding model is not connected yet.";
  return "Thanks for trying NOVA! This is Build 001, so my local demo responder has limited replies. The next milestone is connecting a real language model. Your message is saved on this device.";
}
function sendMessage(){
  const input=$("chatInput").value.trim();
  if(!input) return;
  $("chatInput").value="";
  $("welcome").style.display="none";
  messages.push({role:"user",text:input});
  addBubble("user",input);
  const reply=demoReply(input);
  messages.push({role:"bot",text:reply});
  addBubble("bot",reply);
  saveMessages();
}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();sendMessage();});
$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}});
$("clearBtn").addEventListener("click",()=>{if(confirm("Clear this conversation from this device?")){messages=[];saveMessages();renderMessages();}});
renderMessages();

function savePrompt(kind,prompt,extra){
  if(!prompt.trim()){alert("Please enter a description first.");return;}
  const item={kind,prompt:prompt.trim(),extra,createdAt:new Date().toISOString()};
  const key="nova_ai_01_prompts";
  let list=[];try{list=JSON.parse(localStorage.getItem(key)||"[]")}catch{}
  list.push(item);localStorage.setItem(key,JSON.stringify(list));
  return item;
}
$("imageGenerate").addEventListener("click",()=>{
  const item=savePrompt("image",$("imagePrompt").value,{ratio:$("imageRatio").value,style:$("imageStyle").value});
  if(item)$("imageNotice").textContent="Prompt saved locally. Generation is not connected yet, so no image has been created. Your prompt: "+item.prompt;
});
$("videoGenerate").addEventListener("click",()=>{
  const item=savePrompt("video",$("videoPrompt").value,{duration:$("videoDuration").value,format:$("videoFormat").value});
  if(item)$("videoNotice").textContent="Prompt saved locally. A compatible video model and GPU provider must be connected before a video can be generated. Your prompt: "+item.prompt;
});
$("visionFile").addEventListener("change",e=>{
  const file=e.target.files?.[0];if(!file)return;
  const url=URL.createObjectURL(file);$("visionPreview").src=url;$("visionPreview").hidden=false;
  $("visionNotice").textContent="Image loaded locally for preview: "+file.name+". No AI analysis or upload has occurred.";
});
$("exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(messages,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="nova-chat-history.json";a.click();URL.revokeObjectURL(url);
});
$("deleteDataBtn").addEventListener("click",()=>{
  if(confirm("Permanently delete NOVA chat history stored on this device?")){messages=[];saveMessages();renderMessages();}
});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
