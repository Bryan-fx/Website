(function(){
var log=document.getElementById('log'),cmd=document.getElementById('cmd');
var out={
help:['<span class="y">Commands</span>','/plugins  list my plugins','/frc  my robotics team','/contact  how to reach me','/clear  clear the console'],
plugins:['<span class="g">3 projects loaded</span>','ExamplePlugin  v1.4  <span class="g">enabled</span>','ExampleEconomy  v2.0  <span class="g">enabled</span>','ExampleTool  v0.3  <span class="g">enabled</span>','Scroll down for details.'],
frc:['<span class="a">Team 0000</span>','Programmer. Java, WPILib, autonomous and vision.'],
contact:['<span class="y">Email</span> you@example.com','<span class="y">Discord</span> yourname']
};
function add(h){var p=document.createElement('p');p.innerHTML=h;log.appendChild(p);log.scrollTop=log.scrollHeight}
function run(c){
c=c.trim().replace(/^\//,'').toLowerCase();if(!c)return;
add('<span class="g">&gt; /'+c.replace(/</g,'&lt;')+'</span>');
if(c==='clear'){log.innerHTML='';return}
(out[c]||['<span style="color:#ff8a80">Unknown command.</span> Try /help']).forEach(add)}
add('<span class="d">[Server] Starting portfolio v1.0…</span>');
add('<span class="g">[Server] Done! Type /help to look around.</span>');
document.getElementById('f').addEventListener('submit',function(){run(cmd.value);cmd.value=''});
document.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){run(b.dataset.c)})});
})();
