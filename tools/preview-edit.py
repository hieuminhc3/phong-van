"""Local review player, with the same scene runtime and source tracks as the edit."""
from pathlib import Path
from scipy.io import wavfile
import json, re, wave, numpy as np
root=Path(__file__).resolve().parents[1]
data=root/'kich-ban/ban-dung'
t=json.loads((data/'timeline.json').read_text('utf8'))
audio=[wavfile.read(root/f'audio/{k}_edit.wav',mmap=True)[1] for k in ('voiceover','bgm','sfx')]
N=t['total_samples']
assert all(len(track)==N for track in audio)
import sys
if '--html-only' not in sys.argv:
    peak=0
    with wave.open(str(root/'audio/preview_edit.wav'),'wb') as f:
        f.setparams((2,2,48000,0,'NONE',''))
        for i in range(0,N,480000):
            chunk=sum(track[i:i+480000].astype('float64')*gain for track,gain in zip(audio,[1,.24,.85]))
            peak=max(peak,np.abs(chunk).max())
            assert peak<32767
            f.writeframesraw(np.rint(chunk).astype('<i2').tobytes())
    print('Preview sample peak',20*np.log10(peak/32768))
def parse(time):
    h,m,s,ms=map(int,re.split('[:,]',time))
    return 3600*h+60*m+s+.001*ms
captions=[]
for b in (data/'subtitles.srt').read_text('utf8').strip().split('\n\n'):
    _,stamp,*lines=b.splitlines()
    start,end=map(parse,stamp.split(' --> '))
    assert len(lines)<=2 and max(map(len,lines))<=40 and start<end and (not captions or captions[-1][1]<=start)
    captions.append([start,end,'\n'.join(lines)])
scenes=[]
for i,scene in enumerate(t['scenes']):
    assert scene['start_frame']==(t['scenes'][i-1]['end_frame'] if i else 0)
    html=(root/'video/compositions'/f"{scene['id']}.html").read_text('utf8')
    spec=json.loads(re.search('const spec = (.+);',html)[1])
    scenes.append([scene['start_sec'],scene['title'],spec])
assert abs(scenes[-1][0]+scenes[-1][2]['duration']-N/48000)<.002
content=(root/'tools/player.template').read_text('utf8')
for token,obj in [('SCENE_DATA',scenes),('CUE_DATA',captions)]:
    content=content.replace(token,json.dumps(obj,ensure_ascii=False).replace('</','<\\/'))
(root/'xem-phong-van.html').write_text(content,encoding='utf8')
dragon_scenes={i:scenes[i] for i in [0,7,18]}
(root/'video/assets/data/dragon-scenes.js').write_text(
    'window.SCENE_DATA = '+json.dumps(dragon_scenes,ensure_ascii=False)+';\n',encoding='utf8')
print(len(scenes),len(captions),N/48000)
