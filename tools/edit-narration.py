"""Build the revised voice, scene clock, chapters and closed captions from the untouched master."""
from pathlib import Path
import json, math, re, wave
import numpy as np
from scipy.io import wavfile

root=Path(__file__).resolve().parents[1]
out=root/'kich-ban'/'ban-dung'
out.mkdir(exist_ok=True)
tl=json.loads((root/'kich-ban/timeline.json').read_text(encoding='utf8'))
rate,voice=wavfile.read(root/tl['audio_master'],mmap=True)
assert rate==48000
# The validated master contains the complete numbered takes, in order, with their original gaps.
# The playback copy is byte-for-byte identical. Never use sentence slices to reassemble it.
import shutil, filecmp
master=root/tl['audio_master']
files={int(f.stem) for f in (root/'giong-doc').glob('*.mp3')}
sent=tl['sentences']
assert [q['id'] for q in sent]==sorted(files)==list(range(1,365))
original=(root/'kich-ban/phong-van-loi-doc.txt').read_text('utf-8-sig')
assert original.split()==' '.join(q['text'] for q in sent).split()
assert len(voice)==round(tl['total_duration_sec']*rate) or abs(len(voice)/rate-tl['total_duration_sec'])<.0001
tl['audio_master']='audio/voiceover_edit.wav'
tl['total_samples']=len(voice)
tl['total_duration_sec']=len(voice)/rate
tl['scenes'][-1]['end_sec']=tl['total_duration_sec']
tl['scenes'][-1]['duration_sec']=tl['total_duration_sec']-tl['scenes'][-1]['start_sec']
tl['acts'][-1]['end_sec']=tl['total_duration_sec']
tl['acts'][-1]['duration_sec']=tl['total_duration_sec']-tl['acts'][-1]['start_sec']
for scene in tl['scenes']:
    lo,hi=scene['mp3_range']
    scene['source_ids']=[q['id'] for q in sent if q['scene']==scene['id']]
    assert scene['source_ids']==list(range(lo,hi+1))
if not (root/tl['audio_master']).exists() or not filecmp.cmp(master,root/tl['audio_master'],shallow=False):
    shutil.copyfile(master,root/tl['audio_master'])
assert filecmp.cmp(master,root/tl['audio_master'],shallow=False)
def stamp(t):
    m,s=divmod(round(t*1000),60000)
    return f'{m//60:02}:{m%60:02}:{s//1000:02},{s%1000:03}'
def split(s,limit):
    words=s.split()
    if len(s)<=limit:return [s]
    # Prefer phrase boundaries, keep Vietnamese names intact.
    choices=[]
    for n in range(1,len(words)):
        a,b=' '.join(words[:n]),' '.join(words[n:])
        if len(a)>limit:break
        if limit==40 and len(b)>40:continue
        score=abs(len(a)-len(s)/math.ceil(len(s)/limit))
        if a[-1] in ',.:?!':score-=11
        if words[n-1] in 'của cho để bằng vì và là với'.split():score+=9
        if words[n-1][0].isupper() and words[n][0].isupper():score+=24
        choices.append((score,a,b))
    _,a,b=min(choices)
    return [a]+split(b,limit)
subs=[]
for q in sent:
    start=round(q['start_sec']*rate)
    v=voice[start:round(q['end_sec']*rate)]
    # Manual phrase breaks for the revised 11.mp3, before "mà chắc" and "đọc lén".
    if q['id']==11 and abs(q['duration_sec']-10.2385)<.0001:
        lines=[
            'Hôm nay tôi kể toàn bộ Phong Vân,\nbộ truyện tranh võ hiệp Hồng Kông',
            'mà chắc nhiều bác thế hệ 8x, 9x\ntừng thuê ở tiệm truyện đầu ngõ,',
            'đọc lén trong giờ học,\nrồi bị cô giáo tịch thu.',
        ]
        assert ' '.join(lines).split()==q['text'].split()
        edges=[0,3.62,7.56,len(v)/rate]
        for a,b,line in zip(edges,edges[1:],lines):
            subs.append(f'{len(subs)+1}\n{stamp(start/rate+a)} --> {stamp(start/rate+b)}\n{line}')
        continue
    # Anchor long cues to nearby low-energy syllable gaps.
    spans=split(q['text'],68)
    prev=0; count=0
    env=np.abs(v[:len(v)//480*480].astype(float).reshape(-1,960)).mean(1)
    for j,w in enumerate(spans):
        count+=len(w.split())
        target=len(v)/rate*count/len(q['text'].split())
        if j==len(spans)-1:edge=len(v)/rate
        else:
            times=np.arange(len(env))*.01
            margin=min(.45,len(v)/rate/len(spans)*.6)
            ok=(times>prev+margin)&(times<len(v)/rate-margin*(len(spans)-j-1))&(np.abs(times-target)<.39)
            edge=times[np.argmin(np.where(ok,np.log(env+20)+12*np.abs(times-target),np.inf))] if ok.any() else target
        assert edge>prev
        subs.append(f'{len(subs)+1}\n{stamp(start/rate+prev)} --> {stamp(start/rate+edge)}\n'+'\n'.join(split(w,40)))
        prev=edge
chapters=[a['chapter_timestamp']+' '+a['title'] for a in tl['acts']]
for file,body in [('timeline.json',json.dumps(tl,ensure_ascii=False,indent=2)),('subtitles.srt','\n\n'.join(subs)),('youtube-chapters.txt','\n'.join(chapters)),('loi-doc.txt',original.rstrip())]:
    (out/file).write_text(body+'\n',encoding='utf8')
print(len(sent),len(subs),len(voice)/rate)
