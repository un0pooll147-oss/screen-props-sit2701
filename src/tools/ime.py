import json
T={'あ':'a','い':'i','う':'u','え':'e','お':'o','か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko','さ':'sa','し':'si','す':'su','せ':'se','そ':'so','た':'ta','ち':'ti','つ':'tu','て':'te','と':'to','な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no','は':'ha','ひ':'hi','ふ':'hu','へ':'he','ほ':'ho','ま':'ma','み':'mi','む':'mu','め':'me','も':'mo','や':'ya','ゆ':'yu','よ':'yo','ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro','わ':'wa','を':'wo','が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go','ざ':'za','じ':'zi','ず':'zu','ぜ':'ze','ぞ':'zo','だ':'da','ぢ':'di','づ':'du','で':'de','ど':'do','ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo','ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po','ー':'-','。':'.','、':',','！':'!','？':'?'}
# よく使われる打ち方に寄せる
T.update({'し':'shi','ち':'chi','つ':'tsu','ふ':'fu','じ':'ji'})
Y={'しゃ':'sha','しゅ':'shu','しょ':'sho','ちゃ':'cha','ちゅ':'chu','ちょ':'cho','じゃ':'ja','じゅ':'ju','じょ':'jo','きゃ':'kya','きゅ':'kyu','きょ':'kyo','りょ':'ryo','にゅ':'nyu','でぃ':'dhi','ふぁ':'fa'}
def units(k):
    out=[];i=0
    while i<len(k):
        two=k[i:i+2]
        if two in Y: out.append([two,Y[two]]);i+=2;continue
        c=k[i]
        if c=='ん':
            nxt=k[i+1:i+2]
            r='nn' if (not nxt or nxt in 'あいうえおやゆよなにぬねのん。、！？') else 'n'
            out.append([c,r]);i+=1;continue
        if c=='っ':
            j=i+1;two=k[j:j+2];r=Y.get(two) or T[k[j]];L=2 if two in Y else 1
            out.append([k[i:j+L],r[0]+r]);i=j+L;continue
        out.append([c,T[c]]);i+=1
    return out
def seg(k,o=None): return {'k':k,'o':o or k,'u':units(k)}
NL={'nl':1}
g03=[seg('はまだしゃちょう','浜田社長'),NL,NL,seg('おつかれさまです。','お疲れさまです。'),seg('きりしまです。','桐島です。'),NL,seg('まねーじゃーの','マネージャーの'),seg('おはなし、','お話、'),seg('ありがとうございます。'),seg('つぎの','次の'),seg('おーでぃしょんを','オーディションを'),seg('うけてから','受けてから'),seg('また'),seg('かんがえさせてください。','考えさせてください。'),NL,NL,seg('よろしくおねがいいたします。','よろしくお願いいたします。')]
g09=[seg('じょゆうとして','女優として'),seg('ふっきする','復帰する'),seg('いしは','意思は'),seg('ありません。'),seg('じたいさせていただきます','辞退させていただきます')]
txt=lambda S:''.join('\n' if s.get('nl') else s['o'] for s in S)
print(repr(txt(g03)));print(repr(txt(g09)))
print(sum(len(r) for s in g03 if 'u' in s for _,r in s['u']), sum(len(r) for s in g09 for _,r in s['u']))
print([u for s in g03+g09 if 'u' in s for u in s['u'] if 'っ' in u[0] or 'ん' in u[0] or 'ー' in u[0]][:12])
json.dump({'g03':g03,'g09':g09},open('/home/claude/digi/tools/ime.json','w'),ensure_ascii=False)
