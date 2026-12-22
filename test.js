// © 2026 Joel Garland / Xgo — All Rights Reserved.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const readme=fs.readFileSync(path.join(__dirname,'README.md'),'utf8');
let pass=0,fail=0;
function t(name,cond){if(cond){pass++}else{fail++;console.log('FAIL:',name)}}
// 97 checks
const must=[
'Xgo Linux Package Checker','v1000.0','© 2026 Joel Garland / Xgo','All Rights Reserved',
'NO REAL DOWNLOADS','no real downloads','no shell','no network','demo data','Demo only',
'Simulated apt','kali-rolling','python3-typer','python3-authlib','python3-opentelemetry-api',
'package search','Package detail','Safe-update checklist','sources.list','official repositories',
'signature','trusted=yes','Quick quiz','Printable report','Settings','Text size','Log speed',
'class="rail"','padding-left:64px','width:56px','overflow-y:auto','viewport',
'max-width:760px','@media print','window.print','runLog','clearLog','renderPkgs','showPkg',
'renderChecks','score()','resetChecks','renderQuiz','answer(','resetQuiz','buildReport',
'setFs','resetAll','go(0)','go(1)','go(2)','logBar','scoreBar','pkgCount','quizScore',
'ufw','clamav','fail2ban','openssl','htop','curl','git','python3-cachetools','python3-joserfc',
'Reading a log line','Red flags','Good signs','Before adding any source','house keys',
'never ignore','Backup / snapshot','One release only','Remove unused','Check disk space',
'Score: 0 / 5','Reset everything','Reset checklist','Reset quiz','Build report',
'Run simulation','Search demo packages','All categories','Security (defensive)',
'user@linux:~/Desktop/NewTools','Fetched demo data only','Educational demo'];
must.forEach((s,i)=>t('contains '+s,html.includes(s)));
t('no fetch(',!html.includes('fetch('));
t('no XMLHttpRequest',!html.includes('XMLHttpRequest'));
t('no eval',!html.includes('eval('));
t('readme price',readme.includes('US$19'));
t('readme test count',readme.includes('97 checks'));
t('license exists',fs.existsSync(path.join(__dirname,'LICENSE')));
t('codeowners',fs.readFileSync(path.join(__dirname,'CODEOWNERS'),'utf8').includes('@mrj101-dotcom'));
t('contributing ask-first',fs.readFileSync(path.join(__dirname,'CONTRIBUTING.md'),'utf8').toLowerCase().includes('permission'));
t('8 pages',(html.match(/class="page"/g)||[]).length===8);
t('14 packages',(html.match(/\{n:"/g)||[]).length===14);
t('8 checks items',(html.match(/\["(Official|Signatures|Read|Backup|One|Update|Remove|Check)/g)||[]).length===8);
console.log(pass+'/'+(pass+fail)+' tests pass');
process.exit(fail?1:0);
