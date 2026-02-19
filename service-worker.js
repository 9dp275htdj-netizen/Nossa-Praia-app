self.addEventListener("install",e=>{
 e.waitUntil(caches.open("estoque-ios-definitivo").then(c=>c.addAll(["./"])));
});