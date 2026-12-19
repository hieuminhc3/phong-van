"""Create a frame index from the local Chrome proof set. Open each shot with its lead-in."""
from pathlib import Path
from html import escape
from base64 import b64encode
from collections import Counter
import json, re

root=Path(__file__).resolve().parents[1]
qa=root/'video/.hyperframes/upgrade/cinema'
timeline=json.loads((root/'kich-ban/ban-dung/timeline.json').read_text('utf8'))
# Chosen frame and review notes, ordered by the narration.
notes="""1|Khí vàng xoáy quanh Hùng Bá, kết thành rồng và bay lên phía trên hai người.
2|Phong và Vân mang hai luồng khí riêng. Máy trở lại Hùng Bá và dừng ở câu hỏi còn bỏ ngỏ.
2|Người kể chào khán giả trong thư phòng. Tiệm truyện hiện bên trái khi anh kể về thời đi học.
1|Đổi từ tranh đen trắng sang tranh màu khi lời kể chuyển từ manga Nhật sang truyện Hồng Kông.
3|Phong và Vân hiện khi giới thiệu các phần truyện. Hùng Bá xuất hiện ở câu hỏi về lời sấm.
2|Giữ phần giải nghĩa ở đầu cảnh rồi lùi ra khi hai nhân vật xuất hiện.
8|Ba tuyệt kỹ dùng băng, mây và gió. Ba tia hợp lại, tiếp theo là vòng khí vàng của Hùng Bá.
1|Rồng chuyển từ vàng sang xanh, ngẩng đầu gầm rồi hạ xuống giữa Hùng Bá và Nê Bồ Tát.
1|Người kể giải thích câu thứ hai của lời sấm trong thư phòng.
3|Huyết khí lần lượt xuất hiện ở con và cha. Máy đi theo sự chuyển giao này.
9|Đao băng áp sát, kiếm lửa trả đòn. Hai người bật lùi sau va chạm giữa khung hình.
1|Mở từ cận Bộ Kinh Vân ra toàn cảnh khi hai huynh đệ nhập khung.
1|Chỉ hiện từng tên môn võ trên đúng nhân vật, bỏ các nhãn mã nguồn.
2|Phong bật lên tung cước bên trái. Vân xuất chưởng bên phải sau một khoảng nghỉ.
4|Thêm hai đối thủ đánh sườn, một cú đá trên không, chưởng đẩy lùi và đòn kết thúc hai phía.
1|Tím sẫm báo hiệu sự nghi kỵ. Máy chuyển từ Hùng Bá sang Khổng Từ.
3|Khổng Từ chắn đường chưởng. Một va chạm ngắn rồi giữ phản ứng của những người còn lại.
4|Sau lời thú nhận với Tần Sương, máy chuyển sang người kể rồi trở lại Hùng Bá khi nhắc đến người ngồi phòng sếp.
8|Hùng Bá phản đòn, Phong và Vân hợp khí rồi phá thế phòng thủ. Hai luồng khí của Phong và Vân cắt qua bóng rồng khi Hùng Bá bại trận.
4|Vô Danh chặn đòn, mở trận kiếm rồi đẩy lùi nhóm sát thủ đúng câu kể.
1|Máy lùi ra để lộ U Nhược bên cha, không thêm đòn đánh.
3|Đường kiếm dừng ở U Nhược. Ánh sáng tắt trước khoảng lặng của Hùng Bá.
1|Hỏa khí làm rõ thế áp đảo của Tuyệt Vô Thần trước khi các nhân vật khác xuất hiện.
2|Sóng chấn động nổ giữa Long Cốt vào lúc vật này vỡ.
6|Nội lực đỏ chuyển thành sét bao quanh Phong nhập ma, tiếp theo là một đường Ma Đao.
1|Huyết khí trở lại trong hồi tưởng, máy chuyển về phía cha và lắng xuống.
1|Đổi điểm nhìn giữa hai người bạn thời thơ ấu, giữ Đoạn Lãng ở cuối nhịp.
3|Phong, Vân và Tần Sương hợp kích làm vỡ Long Cốt. Phần sau chuyển sang phá chiêu của Thiên Hoàng.
9|Chưởng phá ma kết thúc trước vách núi. Máy hạ theo cú rơi của Vân, giữ Phong ở mép vực.
1|Tách hai nhân vật bằng độ trong suốt và một nhịp lùi máy dài.
2|Theo cuộc gặp Hoài Không và Trác Sơn, đổi cỡ cảnh ở lúc nhận ra thân phận.
2|Lia theo thuyền, trở lại Đế Thích Thiên với khí lửa và ấn băng.
0|Bảy thanh kiếm xuất hiện trước Long Nguyên. Hợp kích, phản đòn và cú đánh từ sau lưng có mốc riêng.
3|Chờ qua câu đố mới cho Đoạn Lãng xuất hiện. Hỏa khí bùng lên trước đòn hợp sức.
2|Mở khung để đón nhân vật thứ ba khi câu chuyện chuyển sang ví dụ đời thường.
2|Băng mọc từ phía dưới thành hai lớp trước và sau nhân vật, chừa khuôn mặt ở giữa.
1|Máy theo lần lượt ba người con rồi trở về chính diện để đối chiếu đời cha.
2|Hai kiếm thủ quyết đấu. Vết nứt Kiếm Giới mở sau trận, mười bóng đen thoát ra ở câu 296.
3|Khe tím mở trên hồ rồi thu lại dưới vòng ấn vàng. Bỏ nhãn Dịch Phong đã giới thiệu ở cảnh trước.
2|Một đường kiếm và chớp đỏ ngắn. Để trống phần còn lại cho sự hy sinh của Bộ Thiên.
2|Kiếm ý xòe thành vòng cung rồi chụm về hướng Liên Thành Chí. Chuyển sang khoảng lặng của Vô Danh.
2|Thu từ ba huynh đệ về một mình Hùng Bá để quay lại lời tiên tri.
1|Lia theo từng người rời Hùng Bá. Bỏ chuỗi chữ RETRY và các dòng tóm tắt lời kể.
3|Đổi điểm nhìn qua ba thế hệ. Cảnh vực dùng chuyển động rơi, không lặp cú nổ.
4|Đưa đòn đối kháng lên màn chiếu trong rạp để ba diễn viên bên dưới vẫn rõ mặt.
1|Giữ người kể ở trung tâm khi giải thích việc rút gọn nguyên tác.
2|Phong đứng trên chồng sách, Vân đứng cạnh nến khi người kể chào khán giả.""".splitlines()

blocks=[]
kinds=Counter()
assert len(notes)==len(timeline['scenes'])==47
samples=0
vfx_count=0
for row,line in zip(timeline['scenes'],notes):
    sid=row['id']
    img,copy=line.split('|')
    key=('rig-'+sid) if sid in {'S01','S08','S19'} else sid
    frames=json.loads((qa/(key+'.json')).read_text())
    preferred={'S01':9.37,'S08':26.12,'S19':28.43,'S03':9,'S04':4,'S05':17,'S06':14,'S11':8.34,'S18':38,'S27':9,'S28':4.89,'S31':36,'S35':18,'S38':21.7,'S44':26.4,'S45':28.89,'S47':19}
    if sid in preferred:img=min(range(len(frames)),key=lambda i:abs(frames[i]-preferred[sid]))
    samples+=len(frames)
    data=(root/'video/compositions'/(sid+'.html')).read_text('utf8')
    spec=json.loads(re.search('const spec = (.+);',data)[1])
    effects=[e['kind'] for e in spec['film']]+[e['kind'] for e in spec['beats'] if e['kind']=='qi']
    kinds.update(effects)
    vfx_count+=bool(effects)
    t=row['start_sec']+frames[int(img)]
    cue=max(row['start_sec']+.01,t-1.7)
    thumb=b64encode((qa/f'{key}_{img}.jpg').read_bytes()).decode()
    stamp=f'{int(t//60):02}:{t%60:04.1f}'
    link='xem-phong-van.html#t='+str(round(cue,3))
    blocks.append(f"""<a href="{link}" target="_blank" rel="noopener" data-vfx="{int(bool(effects))}">
      <img src="data:image/jpeg;base64,{thumb}" alt="Khung hình {sid}">
      <div><small>{sid}　·　{stamp}　▶</small><h2>{escape(row['title'])}</h2>
      <p>{copy}</p></div></a>""")
doc="""<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Phong Vân • Bảng kiểm 47 cảnh</title>
<style>
*{box-sizing:border-box}body{background:#10151c;color:#f3ede2;margin:0 auto;padding:32px 4vw 60px;max-width:1440px;font:16px/1.53 system-ui}
h1{font:700 clamp(35px,6vw,74px)/1 Georgia,serif;margin:14px 0}h2{font-size:18px;line-height:1.35;margin:7px 0}p{color:#c0c9d3;margin:7px 0}
header{max-width:900px}small{color:#f4c679;font:bold 14px/1.3 monospace;letter-spacing:.06em}
nav{display:flex;gap:9px;margin:25px 0;flex-wrap:wrap}
button,nav a{border:1px solid #59616a;background:#171f29;color:white;padding:9px 14px;border-radius:7px;font:inherit;text-decoration:none;cursor:pointer}
nav a,button[aria-pressed=true]{background:#f4c679;color:#15151c;border-color:#f4c679}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(345px,100%),1fr));gap:20px}
main a{display:block;background:#19212c;border-radius:9px;overflow:hidden;color:inherit;text-decoration:none;border:1px solid #313943}
main a:hover,main a:focus{border-color:#ffd383}main a[hidden]{display:none}img{width:100%;aspect-ratio:16/9;display:block}main div{padding:17px}footer{margin-top:30px;max-width:950px}
</style>
<header><small>CODER KỂ CHUYỆN　/　20 PHÚT 52,38 GIÂY</small><h1>Phong Vân</h1>
<p>47 cảnh · 35 nhãn ngắn · 479 đoạn phụ đề tùy chọn</p>
<p>Mốc trên mỗi ảnh là thời điểm chụp. Bấm vào ảnh để mở bản xem trước nhịp đó tối đa 1,7 giây, rồi nhấn phím cách để phát.</p></header>
<nav><a href="xem-phong-van.html">▶ Xem từ đầu</a><button aria-pressed="true">Tất cả 47 cảnh</button><button aria-pressed="false">{vfx_count} cảnh có VFX mới</button></nav>
<main>""" + ''.join(blocks) + f"""</main><footer>
<h2>Lời đọc và chữ trên hình</h2><p>Giữ 35 trong số 106 lượt chữ sau khi tinh gọn. Giữ đủ 364 tệp theo thứ tự gốc, gồm cả cách đọc tên diễn viên và vai diễn trong câu 350.</p><h2>Phạm vi kiểm tra</h2>
<p>Đối chiếu {samples} khung hình mẫu, kiểm tra vị trí chữ theo bước 0,38 giây và thử chuyển qua 47 cảnh. Đường giọng đọc khớp từng byte với bản thu tổng. Bản phối stereo 48 kHz có đỉnh mẫu −1,10 dBFS. Chưa xem liền mạch toàn bộ 20 phút 52 giây.</p>
<p>Thời lượng mỗi cảnh theo bản thu gốc. {sum(kinds.values())} lượt hiệu ứng gồm {kinds['arc']+kinds['palm']+kinds['ray']} đường đòn, {kinds['burst']} nhịp va chạm, {kinds['aura']} lớp hào quang và các hiệu ứng khác. 24 điểm chuyển có hiệu ứng, 22 điểm cắt thẳng.</p>
<p>HyperFrames cảnh báo về lớp nền tiêu đề cũ và lớp phụ đề rời. Tiêu đề cũ không dùng trong bản dựng. Bật phụ đề bằng nút Phụ đề ở trình xem.</p>
</footer><script>
const buttons=document.querySelectorAll('button');
buttons.forEach((b,i)=>b.onclick=()=>{{
 buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
 document.querySelectorAll('main a').forEach(el=>el.hidden=!!i&&el.dataset.vfx==='0');
}});
</script></html>"""
(root/'kiem-tra-phong-van.html').write_text(doc,'utf8')
print(len(blocks),samples,kinds)

