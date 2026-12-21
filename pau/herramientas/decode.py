import sys,re
SP={'i':'á','p':'é','t':'í','y':'ó','~':'ú','x':'ñ','j':'à','q':'è','z':'ò','¶':'’','\x83':'ç','o':'ï','|':'ü','Ò':'”','Ñ':'“','Á':'Á'}
def dec_word(w):
    out=[]
    for c in w:
        if c in SP: out.append(SP[c])
        elif 3<=ord(c)<=93: out.append(chr(ord(c)+29))
        else: out.append(c)
    return ''.join(out)
def enc_score(line):
    s=line.strip()
    if not s: return 0
    lo=sum(1 for c in s if c.islower() and c not in 'iptyxjqz')
    up=sum(1 for c in s if c.isupper() or c in '#$%&()0123456789')
    return up/(lo+up+1)
for line in open(sys.argv[1], encoding='utf-8', errors='replace'):
    if enc_score(line)>0.6:
        print(re.sub(r'\S+',lambda m:dec_word(m.group(0)),line.rstrip()))
    else:
        print(line.rstrip())
