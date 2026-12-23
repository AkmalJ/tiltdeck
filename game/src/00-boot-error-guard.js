/* 00-boot-error-guard.js — Boot: surface any runtime error on-screen (never a silent blank deck). */
"use strict";
window.onerror=(m,s,l,c,err)=>{const d=document.createElement("div");
 d.style.cssText="position:absolute;top:200px;left:260px;color:#ff5a3a;font:700 15px Verdana;z-index:9;white-space:pre;background:#fff";
 d.textContent="ERR: "+m+"\n"+(err&&err.stack||l);document.body.appendChild(d);};
