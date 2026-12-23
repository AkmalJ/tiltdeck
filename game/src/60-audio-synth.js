/* 60-audio-synth.js — Audio: synth engine + harbour shanty; mute sets master gain to exactly 0. */
"use strict";
/* ===== AUDIO — synth engine + harbour shanty, mute = master gain exactly 0 ===== */
let AC=null,master=null,engineOsc=null;
function audio(){if(AC)return;AC=new(window.AudioContext||window.webkitAudioContext)();
  master=AC.createGain();master.gain.value=S.muted?0:0.5;master.connect(AC.destination);
  engineOsc=AC.createOscillator();engineOsc.type="sawtooth";engineOsc.frequency.value=60;
  const eg=AC.createGain();eg.gain.value=0.045;engineOsc.connect(eg);eg.connect(master);engineOsc.start();
  const notes=[262,330,392,523,392,330,294,392,440,392,330,262];let step=0;
  setInterval(()=>{if(!AC||S.muted)return;const o=AC.createOscillator(),g=AC.createGain();
    o.type="triangle";o.frequency.value=notes[step++%notes.length];
    g.gain.setValueAtTime(0.07,AC.currentTime);g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+0.42);
    o.connect(g);g.connect(master);o.start();o.stop(AC.currentTime+0.45);},440);}
function clank(f){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type="square";
  o.frequency.value=f;g.gain.setValueAtTime(0.12,AC.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+0.25);
  o.connect(g);g.connect(master);o.start();o.stop(AC.currentTime+0.26);}
