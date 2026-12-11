const STORAGE_KEY='community_test_records_v1';
function getRecords(){return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');}
function saveRecord(data){const records=getRecords();const amount=Number(data.amount);if(!Number.isSafeInteger(amount)||amount<=0||amount>1000000)throw Error('金額須為1至1000000元');const record={...data,amount,id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:'pending'};records.push(record);localStorage.setItem(STORAGE_KEY,JSON.stringify(records));return record;}
function pendingCount(){return getRecords().filter(r=>r.status==='pending').length;}
function deleteLocalRecord(id){localStorage.setItem(STORAGE_KEY,JSON.stringify(getRecords().filter(r=>r.id!==id)));}
function updateNetworkStatus(){const el=document.getElementById('status');if(el){el.textContent=navigator.onLine?'🟢 網路已連線':'🟠 目前離線中';el.className=navigator.onLine?'online':'offline';}}
window.addEventListener('online',updateNetworkStatus);window.addEventListener('offline',updateNetworkStatus);
async function uploadRecord(key,record){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),30000);try{const response=await fetch('https://script.google.com/macros/s/AKfycbyCQFzbn2nXWv9fyfXBoMbgCz0A7kqy19Wyz_UT4jrXrCHVPKjExNqww_2ZFVJMIhir/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({key,record}),redirect:'follow',signal:controller.signal});if(!response.ok)throw Error('HTTP '+response.status);return await response.json();}finally{clearTimeout(timer);}}
