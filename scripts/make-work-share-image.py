# Draws public/og/work.png, the share image for /work/, in the site's fonts.
# Needs Pillow and the font files in /tmp/fonts (see make-resume-pdf.sh for where they come from).
# Usage: python3 scripts/make-work-share-image.py public/og/work.png
import sys
from PIL import Image, ImageDraw, ImageFont
W,H=1200,630
ink=(29,36,51); graphite=(91,100,114); orange=(194,65,12); rule=(226,229,234)
img=Image.new('RGB',(W,H),'white'); d=ImageDraw.Draw(img)
def font(path,size,axes):
    f=ImageFont.truetype(path,size)
    try: f.set_variation_by_axes(axes)
    except Exception as e: print('axes',e)
    return f
F='/tmp/fonts/'
# orange strip like the site banner
d.rectangle([0,0,W,64],fill=orange)
d.text((80,32),"OPEN TO WORK",font=font(F+'HankenGrotesk[wght].ttf',24,[600]),fill='white',anchor='lm')
name=font(F+'Newsreader[opsz,wght].ttf',96,[600,72])
d.text((80,250),"Reuben Ingber",font=name,fill=ink,anchor='ls')
sub=font(F+'Newsreader[opsz,wght].ttf',48,[400,36])
d.text((80,330),"Engineering leader, open to new roles",font=sub,fill=ink,anchor='ls')
small=font(F+'HankenGrotesk[wght].ttf',30,[400])
d.text((80,400),"Forward Deployed Engineer, engineering leadership or product engineering",font=small,fill=graphite,anchor='ls')
d.line([80,500,W-80,500],fill=rule,width=2)
d.text((80,560),"reubeningber.com/work",font=font(F+'HankenGrotesk[wght].ttf',30,[600]),fill=ink,anchor='ls')
d.text((W-80,560),"New York City or remote",font=small,fill=graphite,anchor='rs')
img.save(sys.argv[1],optimize=True)
