# Une los renders: escenario en WebP y sombra = con calado / sin calado, en gris y a media medida
from PIL import Image, ImageChops
import sys,os
D='/home/user/prototipo-vivo/decorado/';os.makedirs(D,exist_ok=True)
for v,h in enumerate(['manana','tarde','noche']):
    for k,n in (('c','computadora'),('m','movil')):
        f=f'/home/user/decorado/salida/{v}{k}.png'
        if not os.path.exists(f) or (v<2 and not os.path.exists(f[:-4]+'-con.png')): continue
        a=Image.open(f).convert('RGB');a.save(D+f'{h}-{n}.webp',quality=82,method=6)
        if v<2:
            b=Image.open(f[:-4]+'-con.png').convert('RGB');m=(a.width//2,a.height//2);A=a.resize(m).convert('L');B=b.resize(m).convert('L')
            s=Image.new('L',m);s.putdata([min(255,int(255*(y+2)/(x+2))) for x,y in zip(A.getdata(),B.getdata())]);s.save(D+f'{h}-{n}-sombra.webp',quality=70,method=6)
for f in sorted(os.listdir(D)): print(f,os.path.getsize(D+f)//1024,'KB')
