import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
src=sys.argv[1];out=sys.argv[2];per=int(sys.argv[3]) if len(sys.argv)>3 else 6;W=int(sys.argv[4]) if len(sys.argv)>4 else 260
fs=sorted(glob.glob(src))
font=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',18) if os.path.exists('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc') else None
ims=[Image.open(f).convert('RGB') for f in fs]
h=max(int(i.height*W/i.width) for i in ims)
rows=(len(ims)+per-1)//per
sheet=Image.new('RGB',(per*(W+10)+10,rows*(h+34)+10),'#444')
d=ImageDraw.Draw(sheet)
for k,(f,i) in enumerate(zip(fs,ims)):
    r,c=divmod(k,per);x=10+c*(W+10);y=10+r*(h+34)
    sheet.paste(i.resize((W,int(i.height*W/i.width))),(x,y+24));d.text((x,y),os.path.basename(f),fill='white',font=font)
sheet.save(out);print(out,sheet.size,len(fs))
