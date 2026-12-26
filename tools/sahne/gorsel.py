"""cikti/*.png -> iki sitenin webp'leri. python3 gorsel.py"""
import subprocess,os,shutil
from concurrent.futures import ThreadPoolExecutor as T
C='cikti/'; P='../portfolyo/public/assets/sahne/'; L='../landing/public/sahne/'
os.makedirs(P+'ad',exist_ok=True); os.makedirs(L+'studyo',exist_ok=True)
is_=[]
def w(k,h,g,q=80,crop=None):
    if not os.path.exists(k) or (os.path.exists(h) and os.path.getmtime(h)>os.path.getmtime(k)): return
    is_.append(['cwebp','-quiet','-m','6','-sharp_yuv','-q',str(q)]+(['-crop']+crop if crop else [])+['-resize',str(g),'0',k,'-o',h])
for n in 'paketsoft avantaj blankreel yorunge mehtapp studytrack fit'.split():
    for g in(1000,2000): w(C+n+'.png',P+f'{n}-{g}.webp',g)
for n in 'studytrack mehtapp yorunge fit blankreel mail ui'.split():
    for g in(1000,2000): w(C+n+'.png',L+f'{n}-{g}.webp',g)
for s,D in(('ad',P),('studyo',L)):
    w(C+s+'.png',D+s+'.webp',2560,92); w(C+s+'.png',D+s+'-1280.webp',1280,90); w(C+s+'_dar.png',D+s+'-dar.webp',1200,91)
    for i in range(17): w(C+f'sk/{s}-{i:02d}.png',D+f'{s}/{i:02d}.webp',1920,88)
for g in(1000,2000): w(C+'ad.png',L+f'eymen-{g}.webp',g,90,['0','440','2560','973'])
with T(4) as t: list(t.map(lambda a:subprocess.run(a,check=True),is_))
print(len(is_),'görsel')
