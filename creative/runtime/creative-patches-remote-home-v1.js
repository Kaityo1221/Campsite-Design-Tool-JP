(()=>{
  const previous=window.applyCreativePatches;
  if(typeof previous!=='function')return;
  window.applyCreativePatches=function(src){
    src=previous(src);
    // Preserve the existing export/save menu action, but keep its target on this deployment.
    src=src.split("location.href='https://kaityo1221.github.io/Campsite-Design-Tool-JP/'").join("location.href='../index.html'");
    const style=`<style id="cmRemoteHomeStyle">
      #cmRemoteHomeEntry{order:99;min-height:44px;padding:10px;border:1px solid #e1ca90;border-radius:14px;background:#28251d;color:#fff8e8;font-weight:800}
      #cmRemoteHomeEditor{position:fixed;left:10px;top:calc(58px + env(safe-area-inset-top));z-index:1000;min-height:44px;padding:0 10px;border:1px solid var(--edge);border-radius:13px;background:#fffdf7;color:var(--ink);font-weight:900}
      .left-hand #cmRemoteHomeEditor{left:auto;right:10px}
      body:has(.entry:not(.hidden)) #cmRemoteHomeEditor,body.cm-placement-docked #cmRemoteHomeEditor,body:has(.cm-sheet) #cmRemoteHomeEditor,body:has(#cmStandaloneSaveMenu) #cmRemoteHomeEditor{display:none!important}
    </style>`;
    const runtime=`<script id="cmRemoteHomeRuntime">
      (()=>{
        const entryPanel=document.querySelector('#entry .entry-panel');
        if(!entryPanel||document.getElementById('cmRemoteHomeEntry'))return;
        const makeButton=(id,action)=>{
          const b=document.createElement('button');b.type='button';b.id=id;b.textContent='⌂ ホームへ';b.addEventListener('click',action);return b;
        };
        entryPanel.appendChild(makeButton('cmRemoteHomeEntry',()=>{location.href='../index.html'}));
        document.body.appendChild(makeButton('cmRemoteHomeEditor',()=>{
          // Same existing save calls as the editor's current Back action.
          // Do not navigate if the existing save functions are unavailable.
          if(typeof snapshot!=='function'||typeof cmPersistCurrent!=='function')return;
          snapshot();cmPersistCurrent();location.href='../index.html';
        }));
      })();
    </script>`;
    if(!src.includes('id="cmRemoteHomeStyle"'))src=src.replace('</head>',style+'</head>');
    if(!src.includes('id="cmRemoteHomeRuntime"'))src=src.replace('</body>',runtime+'</body>');
    return src;
  };
})();
