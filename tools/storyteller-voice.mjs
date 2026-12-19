import fs from "node:fs";

// Sample the dry narration, never the music mix. One hex digit per frame
// keeps offline playback and silent timeline seeks independent of Web Audio.
export function speechTrack(file, scenes, fps) {
  const fd = fs.openSync(file,"r");
  try {
    const header = Buffer.alloc(4096);
    fs.readSync(fd,header,0,header.length,0);
    let data = 12;
    while (data+8 <= header.length && header.toString("ascii",data,data+4)!=="data") {
      const n = header.readUInt32LE(data+4);
      data += 8+n+(n%2);
    }
    if (data+8>header.length || header.toString("ascii",0,4)!=="RIFF" ||
        header.toString("ascii",8,16)!=="WAVEfmt " || header.readUInt16LE(20)!==1 ||
        header.readUInt16LE(22)!==2 || header.readUInt32LE(24)!==48000 || header.readUInt16LE(34)!==16) {
      throw Error("Expected 48 kHz stereo PCM16 voiceover");
    }
    const frames = {};
    for (const {id,start_sec,duration_sec} of scenes) {
      const step = 48000/fps;
      const pcm = Buffer.alloc(Math.ceil(duration_sec*fps+2)*step*4);
      fs.readSync(fd,pcm,0,pcm.length,data+8+4*Math.round(start_sec*48000));
      let keys = "";
      for (let i=0; i<pcm.length/4-step; i+=step) {
        let power=0;
        for (let j=i; j<i+step; j++) power+=pcm.readInt16LE(j*4)**2;
        const rms=Math.sqrt(power/step);
        keys+=Math.min(15,Math.round(15*Math.sqrt(Math.max(0,rms-210)/7200))).toString(16);
      }
      frames[id]=keys;
    }
    return {fps,frames};
  } finally {
    fs.closeSync(fd);
  }
}
