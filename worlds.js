function setupGallery(){
 const grid=document.querySelector('#worlds');
 if(!grid)return;
 grid.onclick=e=>{
 const a=e.target.closest('a');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const box=document.createElement('div');
 box.id='photoView';
 box.setAttribute('role','dialog');
 box.setAttribute('aria-label',a.textContent);
 box.innerHTML='<button aria-label="Close photo">×</button><img alt="">';
 const img=box.querySelector('img');
 img.src=a.querySelector('img').src;
 img.alt=a.textContent;
 grid.after(box);
 box.onclick=()=>{box.remove();a.focus()};
 box.onkeydown=ev=>{if(ev.key==='Escape')box.click();if(ev.key==='Tab')ev.preventDefault()};
 box.querySelector('button').focus();
 };
}
setupGallery();
