self.addEventListener("push",event=>{
 let data={};try{data=event.data?event.data.json():{};}catch(e){data={body:event.data?.text?.()||"Tenés un mensaje nuevo."};}
 const title=data.title||"MARKET · Nuevo mensaje";
 const options={body:data.body||"Recibiste un mensaje nuevo.",tag:data.tag||"market-message",renotify:true,data:{url:data.url||self.registration.scope}};
 event.waitUntil(self.registration.showNotification(title,options));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const target=event.notification.data?.url||self.registration.scope;
 event.waitUntil((async()=>{
  const list=await clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of list){if("focus" in client){await client.focus();if("navigate" in client)await client.navigate(target);return;}}
  if(clients.openWindow)await clients.openWindow(target);
 })());
});
