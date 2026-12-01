"""Make Open Graph images (1200x630) for each language."""
from PIL import Image, ImageDraw, ImageFont
import pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
B='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'; R='/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
T={'ko':('민주적 AI 관측소','누구의 것인가 · 누가 결정하는가 · 누구를 위한 것인가',1),
   'en':('Democratic AI Observatory','Whose is it? · Who decides? · Who benefits?',0),
   'ja':('民主的AIオブザーバトリー','誰のものか · 誰が決めるのか · 誰のためか',2)}
for lang,(title,sub,idx) in T.items():
    im=Image.new('RGB',(1200,630),'#5F4B8B'); d=ImageDraw.Draw(im)
    cx,cy,r=1010,170,90
    d.ellipse((cx-r,cy-r,cx+r,cy+r),outline='#E6E6FA',width=14)
    d.line((cx,cy-r,cx,cy+r),fill='#E6E6FA',width=14)
    for s in (-1,1): d.line((cx,cy,cx+s*r*0.707,cy+r*0.707),fill='#E6E6FA',width=14)
    d.text((80,110),'DEMOCRATIC AI OBSERVATORY',font=ImageFont.truetype(B,26,index=idx),fill='#E6E6FA')
    f=ImageFont.truetype(B,84 if lang!='en' else 76,index=idx)
    d.text((80,290),title,font=f,fill='#FFFFFF')
    d.rectangle((80,420,170,430),fill='#E8B24A')
    d.text((80,460),sub,font=ImageFont.truetype(R,34,index=idx),fill='#ECE9F7')
    d.text((80,550),'democratic-ai.peacecode.net · PeaceCode',font=ImageFont.truetype(R,24,index=idx),fill='#CFC8E8')
    im.save(ROOT/f'assets/og-{lang}.png',optimize=True)
print('og ok')
