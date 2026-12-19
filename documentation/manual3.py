from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit,ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image
import fitz,io,json,base64
for n,f in [('R','DejaVuSans'),('B','DejaVuSans-Bold')]:pdfmetrics.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/'+f+'.ttf'))
fn='/mnt/data/Pebble_v3_Manual.pdf';c=canvas.Canvas(fn,pagesize=A4);c.setTitle('Pebble 3 | Family guide and original card catalogue')
cards=json.load(open('Default_cards.json'));pics=json.load(open('app/pictures.json'));ink='#222845';purple='#50409D';green='#106052'
def text(x,y,t,n=11,b='R',color=ink):
 c.setFillColor(color);c.setFont(b,n);c.drawString(x,y,t)
def rect(x,y,w,h,bg):
 c.setFillColor(bg);c.roundRect(x,y,w,h,8,fill=1,stroke=0)
def icon(k,x,y,size):
 d=fitz.open(stream=base64.b64decode(pics[k].split(',')[1]),filetype='svg')
 img=d[0].get_pixmap(matrix=fitz.Matrix(3,3),alpha=True);c.drawImage(ImageReader(io.BytesIO(img.tobytes())),x,y,size,size,mask='auto')
def page(i,title):
 global y
 c.bookmarkPage(str(i));c.addOutlineEntry(title,str(i))
 text(39,792,'PEBBLE    /    03                                      FAMILY & CAREGIVER GUIDE',10,'B',green)
 text(39,743,title,24,'B')
 text(39,28,'Open Pebble   ↗',10,'B',purple);c.linkURL('https://github.com/ardhin23/pebble',(39,24,161,44))
 text(191,28,'Twemoji artwork · CC BY 4.0',9,'R',green);c.linkURL('https://github.com/jdecked/twemoji',(190,22,365,39))
 text(480,28,'Page '+str(i)+' of 5',10,'B',green);y=706
def block(a,b):
 global y
 text(39,y,a,14,'B',purple);y-=22
 for l in simpleSplit(b,'R',11.4,514):text(39,y,l,11.4);y-=16.5
 y-=16
def note(t):
 global y
 ls=simpleSplit(t,'B',10.7,482);rect(39,y-len(ls)*16-8,516,len(ls)*16+22,'#e0f5ec')
 for l in ls:text(55,y-5,l,10.7,'B',green);y-=16
def end():
 print(round(y));assert y>48;c.showPage()
page(1,'Start with one message')
block('Open the shared board','Use the Open Pebble link below and sign in with the owner’s ChatGPT account. The board starts with Feelings. Choose Feelings or Needs and then a group. The original board has eight cards per group. Your changes can make a group smaller or larger.')
block('Show a card or combine two','Tap a picture to show its words. Try Feelings → Everyday → I’m worried. Press Join cards below the grid, then Needs → Everyday → Stay with me. The message now contains both phrases. Undo removes the last part while joining. Press Joining cards to leave that mode.')
for i,(label,k,col) in enumerate([('I’m worried','1f61f','#ebe6fc'),('Stay with me','1fac2','#ddf5ec')]):
 x=40+264*i;rect(x,y-52,251,61,col);icon(k,x+12,y-42,40);text(x+66,y-27,label,13,'B')
y-=85
block('Choose when to speak','The message stays silent until you press Speak. Stop voice interrupts playback and leaves the text visible. The × beside Speak clears the message. Your device’s English voice may use an online service.')
block('Use quick replies','Yes, No, Not sure and Stop start above the two categories. A quick reply replaces the entire message and exits joining. You can change these four cards too. Give the child a familiar way to refuse or ask for help if you move them.')
block('Find the other tools','Manage cards is below the card grid. The gear changes the palette only. Draw opens the canvas. Now & next is called Plan on smaller screens. Pages 4 and 5 list the starting vocabulary.')
note('Help me shows a request on this device. It does not contact anyone. A child can also point, gesture, use speech or end the turn.')
end()
page(2,'Personalise all 108 cards')
block('1    Find the card','Press Manage cards below the board. Search by the original or current label. Filter by Category, Group or Visibility. Clear filters returns to the full list. The counts show how many cards are visible and hidden across the board.')
block('2    Hide or bring back a card','Press Hide beside a card. The change takes effect immediately on the board and in Partner mode. To bring it back, clear filters, choose Visibility → Hidden and press Show. Hiding preserves the card’s label, icon and location.')
block('3    Change the label and picture','Press the card’s picture or name. Enter a short, unique Card label. Speak uses those words. Search the 387 Twemoji icons by a word such as “apple”, or browse with More icons. Select a picture and check the preview. Blank or duplicate labels cannot be saved.')
block('4    Choose where it belongs','Choose Feelings or Needs, then check Group. Changing category selects Everyday first. Quick replies puts the card in the reply bar instead. A card in that bar replaces a message even while joining. Check Show on board, press Save card, then Done.')
block('5    Undo or restore','Cancel closes an unsaved edit. Undo in the manager reverses the last saved change while the manager stays open. To restore one card later, open its editor, press Use original and then Save card. This restores its picture, words, location and visibility. If another card uses its original label, rename that card first.')
rect(39,y-92,516,104,'#efecff');icon('1f34f',54,y-63,46);text(117,y-10,'Try a familiar food request',12,'B',purple)
for i,l in enumerate(simpleSplit('Find Food, enter “I want an apple”, search for “apple” and choose the green apple. Keep Needs → Everyday and save. Search “Food” to find it again after renaming.','R',10.8,412)):text(117,y-29-15*i,l,10.8)
y-=100
end()
page(3,'Partner mode, drawing and settings')
block('Present one option at a time','Agree on a comfortable signal while the child is calm. Choose a group and press Partner mode. This clears the previous message. Visible quick replies come first, followed by the visible cards in the open group. The first option is only a suggestion. Hidden cards are skipped.')
block('Wait for the child','Press Next to move forward. There is no timer. Press Select only after a clear signal. If uncertain, press End without choosing. If the group and reply bar are both empty, show a card in Manage cards before starting.')
block('Draw a message','Press Draw. Use Pen for a freehand line or drag to draw a Circle or Rectangle. Choose Line for the outline colour. Choose Bucket, set Fill and tap inside a closed shape. A gap can let colour spread. Undo reverses up to 12 actions, including Clear. Use Board to return. Drawing and message survive switching, but reloading removes both.')
block('Set a plan or change colours','Open Now & next and choose the current and following activities. The plan stays until changed. In the gear menu, choose Lilac, Ocean, Forest, Sunset or Paper. The visible save message tells you whether browser storage worked.')
block('Where changes live','Card edits, palette and plan stay in this browser on this site. Version 3 carries over the version 2 palette and plan when available. Use one tab for editing. Other browsers and devices do not sync. Anyone with access to this browser can see the saved labels. Avoid sensitive details.')
note('If you still see version 2, finish any drawing, close all Pebble tabs and reopen the site. Clearing site data can erase your custom cards.')
end()
for t in (0,1):
 page(4+t,['Original cards   /   Feelings','Original cards   /   Needs'][t])
 text(39,711,'This index shows the starting layout. Manage cards lists your current choices.',10)
 y=681
 for g in ([cards[:4]] if t==0 else [])+[[c for c in cards if c['tab']==t and c['group']==j] for j in range(6+t)]:
  text(39,y,g[0]['section'] if len(g)==8 else 'Quick replies',11,'B',purple)
  for i,v in enumerate(g):
   x=39+130*(i%4);yy=y-40-36*(i//4);rect(x,yy,126,33,['#eeebff','#e0f5ed','#fff1d4','#e9f2ff'][i%4])
   icon(v['icon'],x+5,yy+5,23);lines=simpleSplit(v['label'],'R',9,92)
   assert len(lines)<=3
   for j,l in enumerate(lines):text(x+32,yy+13+(len(lines)-1)*5-j*10,l,9)
  y-=91 if len(g)==8 else 55
 if t==0:text(39,y,'Quick replies can be hidden, renamed or moved just like other cards.',10,'R',green)
 print('index',y);c.showPage()
c.save()
d=fitz.open(fn);out=Image.new('RGB',(900,852),'#ccc')
for i,page in enumerate(d):
 q=page.get_pixmap(matrix=fitz.Matrix(.5,.5));out.paste(Image.frombytes('RGB',(q.width,q.height),q.samples),(i%3*300,i//3*426))
out.save('/tmp/book3.png')
