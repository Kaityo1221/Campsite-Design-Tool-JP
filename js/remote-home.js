/* UI-only adapter for legacy device guidance dynamically rendered by v2/v3. */
(()=>{
  const section=document.getElementById('script');
  if(!section)return;
  const sync=()=>{
    for(const link of section.querySelectorAll('a[onclick]')){
      if(!/^openTab\('tool'(?:,\s*this)?\);\s*return false;?$/.test(link.getAttribute('onclick').trim()))continue;
      link.setAttribute('onclick',"openTab('remote-acquire', this); return false;");
      link.textContent='データを取得へ';
    }
  };
  sync();
  new MutationObserver(sync).observe(section,{childList:true,subtree:true});
})();
