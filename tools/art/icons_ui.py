"""More 11x11 pixel icons for the emoji used in menus and cards (v3.6).
Each icon is a 9x9 stamp drawn at (1,1) and outlined, so it lines up with icons.py."""
from kit import Spr

K = {'k': 'out2', 'w': 'fw', 'y': 'fy', 'r': 'fr', 'p': 'fp', 'b': 'fb', 'g': 'l2', 'G': 'l1', 'L': 'l3',
     'o': 'fo', 'n': 'w1', 'N': 'w2', 'm': 'w3', 's': 's2', 'S': 's3', 'h': 'h2', 'H': 'h1', 'c': 'linen', 'C': 'linen2',
     'B': 'b2', 'u': 'gl1', 'U': 'gl2', 'd': 'r1', 'a': 'gold', 'A': 'gold2', 'i': 'iron', 'v': 'b1', 'V': 'b0', 'e': 'w0',
     't': 't2', 'T': 't1', 'x': 'a2', 'z': 'c1', 'Z': 'w1'}

G = {
 '🏡': ["....r....", "...rdr...", "..rrrrr..", ".rrrrrrr.", "ddddddddd", ".cccccCc.", ".cbbcnnc.", ".cbbcnnc.", "gggggnngg"],
 '🏠': ["....r....", "...rdr...", "..rrrrr..", ".rrrrrrr.", "ddddddddd", ".cccccCc.", ".cbbcnnc.", ".cbbcnnc.", ".CCCCnnC."],
 '💌': [".........", "ccccccccc", "cscccccsc", "ccsrcrscc", "cccrrrccc", "ccccrcccc", "ccccccccc", "CCCCCCCCC", "........."],
 '📜': [".NNNNNNN.", "NmmmmmmmN", ".cccccccN", ".cnnnncc.", ".ccccccc.", ".cnnncnc.", ".ccccccc.", "NccccccN.", ".NNNNNNN."],
 '🌳': ["..GgggG..", ".GgggLgG.", "GggLggggG", "gggggLggg", "GgLggggGG", ".GGgggGG.", "...GnG...", "....n....", "...nnn..."],
 '🌲': ["....G....", "...GgG...", "..GgggG..", "...GgG...", "..GggLG..", ".GgggggG.", "..GgggG..", ".GggggggG", "....n...."],
 '☀': ["....y....", ".y..y..y.", "..yyyyy..", "..yaaay..", "yyyaaayyy", "..yaaay..", "..yyyyy..", ".y..y..y.", "....y...."],
 '🌞': ["....y....", ".y..y..y.", "..yyyyy..", "..ykyky..", "yyyyyyyyy", "..ypyp y.".replace(' ', 'y'), "..yykyy..", ".y..y..y.", "....y...."],
 '🌤': ["..y......", "y.yyy....", ".yaaay...", "yyaaySSS.", ".yySSwwwS", "..SwwwwwS", ".SwwwwwwS", ".SSSSSSS.", "........."],
 '▶': [".........", ".gg......", ".gGgg....", ".gGGGgg..", ".gGGGGGg.", ".gGGGgg..", ".gGgg....", ".gg......", "........."],
 '💾': ["bbbbbbbb.", "bwwwwwbbb", "bwwwwwbbb", "bbbbbbbbb", "bbsssssbb", "bbsSSSsbb", "bbsSkSsbb", "bbsSSSsbb", "bbbbbbbbb"],
 '🌿': ["......g..", "....g.gg.", "..g..gGg.", ".ggg.Gg..", "..gGGg.g.", "....Gggg.", "...Gg.g..", "..G......", ".G......."],
 '🍃': ["......gg.", ".....gggg", "....ggLgg", "...ggLgg.", "..gLggg..", ".gggggg..", ".ggg.....", "G........", "........."],
 '🎀': [".........", ".pp...pp.", "pvpp.ppvp", "pvvpppvvp", "pvpvVvpvp", ".pp.V.pp.", "...p.p...", "..pp.pp..", ".pp...pp."],
 '🧺': ["...NNN...", "..N...N..", ".N.....N.", "nnnnnnnnn", "nNnNnNnNn", "nnnnnnnnn", "NnNnNnNnN", ".nnnnnnn.", "..nnnnn.."],
 '🎪': ["....r....", "...rwr...", "..rwrwr..", ".rwrwrwr.", "rwrwrwrwr", ".w.....w.", ".wrrkrrw.", ".wrkkkrw.", ".wrkkkrw."],
 '📤': ["....b....", "...bbb...", "..b.b.b..", "....b....", "s...b...s", "s.......s", "sSSSSSSSs", "sSSSSSSSs", "sssssssss"],
 '📥': ["....b....", "....b....", "..b.b.b..", "...bbb...", "s...b...s", "s.......s", "sSSSSSSSs", "sSSSSSSSs", "sssssssss"],
 '💚': [".........", ".gg...gg.", "gLgg.gggg", "gLgggggGg", "gggggggGg", ".gggggGg.", "..gggGg..", "...gGg...", "....g...."],
 '💛': [".........", ".yy...yy.", "ywyy.yyyy", "ywyyyyyay", "yyyyyyyay", ".yyyyyay.", "..yyyay..", "...yay...", "....y...."],
 '🧡': [".........", ".oo...oo.", "owoo.oooo", "owoooooHo", "oooooooHo", ".oooooHo.", "..oooHo..", "...oHo...", "....o...."],
 '💙': [".........", ".bb...bb.", "bwbb.bbbb", "bwbbbbbub", "bbbbbbbub", ".bbbbbub.", "..bbbub..", "...bub...", "....b...."],
 '🧪': ["...sss...", "....c....", "....c....", "...cuc...", "...cuc...", "..cuuuc..", ".cuUUUuc.", ".cUUUUUc.", "..ccccc.."],
 '🧒': ["..ZZZZZ..", ".ZZZZZZZ.", ".ZzzzzzZ.", ".zkzzzkz.", ".zzzpzzz.", "..zzzzz..", "...rrr...", "..rrrrr..", "..rrrrr.."],
 '↩': [".........", "..g......", ".gg......", "ggggggg..", ".gg....g.", "..g....g.", "...ggggg.", ".........", "........."],
 '📰': ["ccccccc..", "ckkkkkcC.", "ccccccc C".replace(' ', 'C'), "csscnncC.", "csscccCC.", "csscnncC.", "cccccccC.", "cnnnnncC.", "cccccccC."],
 '🛍': ["...p.p...", "..p...p..", "..p...p..", ".vvvvvvv.", ".vpppppv.", ".vppwppv.", ".vpwwwpv.", ".vppwppv.", ".vvvvvvv."],
 '🏛': ["....S....", "..SSSSS..", "SSSSSSSSS", ".........", "S.S.S.S.S", "S.S.S.S.S", "S.S.S.S.S", "SSSSSSSSS", "sssssssss"],
 '🧵': [".nnnnnnn.", "..ppppp..", "..pvpvp..", "..ppppp..", "..pvpvp..", "..ppppp..", "..pvpvp..", ".nnnnnnn.", "......p.."],
 '🧶': ["..pppp...", ".pvpvpp..", "pvpvpvpp.", "ppvpvpvp.", "pvpvpvpp.", "ppvpvpvp.", ".ppvpvp..", "..pppp.p.", "........p"],
 '🥐': [".........", "..hhhh...", ".hHhHhhh.", "hhHhhHhhh", "hHhhHhhHh", "HhhHhhHhH", ".H.....H.", ".........", "........."],
 '🥧': [".........", "..hhhhh..", ".hHhHhHh.", "hhhhhhhhh", "rrrrrrrrr", "hhhhhhhhh", ".HHHHHHH.", "..sssss..", "........."],
 '🕸': ["S...S...S", ".S..S..S.", "..SSSSS..", ".SS.S.SS.", "SSSSSSSSS", ".SS.S.SS.", "..SSSSS..", ".S..S..S.", "S...S...S"],
 '🍂': ["......o..", ".....ooo.", "...ooHoo.", "..ooHoooo", ".oHoooHo.", ".ooooHo..", "..oHoo...", ".n.oo....", "n........"],
 '🍁': ["....r....", "..r.r.r..", "..rrrrr..", "rrrrdrrrr", ".rrrdrrr.", "..rrdrr..", ".rr.d.rr.", "....d....", "....d...."],
 '🍀': ["..gg.gg..", ".gLggLgg.", ".ggggggg.", "..ggggg..", ".ggggggg.", ".gLggLgg.", "..gg.gg..", "....G....", ".....G..."],
 '🖼': ["aaaaaaaaa", "aBBBBBBBa", "aBBByyBBa", "aBBByyBBa", "aBgBBBBBa", "aggggBBga", "aggggggga", "aaaaaaaaa", "........."],
 '📒': [".yyyyyyy.", "kyyyyyyyy", ".ycccccy.", "kycccccy.", ".yyyyyyyy", "kyyyyyyyy", ".yyyyyyyy", "kyyyyyyyy", ".AAAAAAAA"],
 '📔': [".ttttttt.", "kttttttTt", ".tccccctt", "ktcppcctt", ".tccccctt", "kttttttTt", ".tttttttT", "kttttttTt", ".TTTTTTTT"],
 '📘': [".bbbbbbb.", "kbbbbbbub", ".bcccccbb", "kbcccccbb", ".bbbbbbub", "kbbbbbbub", ".bbbbbbbu", "kbbbbbbub", ".uuuuuuuu"],
 '📗': [".ggggggg.", "kgggggggg", ".gcccccgg", "kgcccccgg", ".gggggggg", "kgggggggg", ".gggggggG", "kgggggggg", ".GGGGGGGG"],
 '🪶': [".......wc", "......wcc", ".....wcc.", "....wcc..", "...wcc...", "..wcc....", ".wcC.....", ".C.......", "C........"],
 '🌙': ["...yyy...", "..yy.....", ".yy......", ".yy......", ".yy......", ".yya.....", "..yyaa.y.", "...yyyyy.", "........."],
 '❄': ["....u....", ".u..u..u.", "..u.u.u..", "...uuu...", "uuuuwuuuu", "...uuu...", "..u.u.u..", ".u..u..u.", "....u...."],
 '🥣': [".........", "..y.o.g..", ".ccCcccc.", "bbbbbbbbb", "bwbbbbbub", ".bbbbbub.", "..bbbbb..", "...uuu...", "........."],
 '♣': ["...kkk...", "...kkk...", ".kkkkkkk.", "kkkkkkkkk", "kkk.k.kkk", ".k..k..k.", "....k....", "...kkk...", "........."],
 '♠': ["....k....", "...kkk...", "..kkkkk..", ".kkkkkkk.", "kkkkkkkkk", "kkk.k.kkk", "....k....", "...kkk...", "........."],
 '♦': ["....r....", "...rrr...", "..rrrrr..", ".rrwrrrr.", "rrwrrrrrr", ".rrrrrrr.", "..rrrrr..", "...rrr...", "....r...."],
 '🍎': ["....n....", "....ng...", ".rrrnrrr.", "rrwrrrrrr", "rwrrrrrrr", "rrrrrrrdr", "rrrrrrrdr", ".rrrrrdr.", "..rr.rr.."],
 '📍': ["..rrrrr..", ".rwrrrrr.", ".rwrrrrr.", ".rrrrrrr.", "..rrrrr..", "...rrr...", "....s....", "....s....", "....s...."],
 '🔎': [".iiii....", "iuuuui...", "iuwuuui..", "iuuuuui..", "iuuuuui..", ".iuuui...", "..iiiN...", ".....NN..", "......NN."],
 '📋': ["...sss...", ".nnsSsnn.", ".ncccccn.", ".ckkcccn.".replace('.c', '.n', 1), ".ncccccn.", ".nkkkccn.", ".ncccccn.", ".nkkcccn.", ".nnnnnnn."],
 '🌊': [".........", "...bbb...", "..bwwbb..", ".bw..bbb.", "......bbb", "bbb..bbbb", "bbbbbbbub", "bubbubbub", "uuuuuuuuu"],
 '💧': ["....b....", "....b....", "...bbb...", "..bbbbb..", ".bwbbbbb.", ".bwbbbbb.", ".bbbbbub.", "..bbbub..", "...uuu..."],
 '🗺': ["cc.ccc.cc", "cCcgCgCcC", "cCggCggcC", "cCgcCbbcC", "cCcrCbbcC", "cCccCcbcC", "cCcgCccgC", "cc.ccc.cc", "........."],
 '🔔': ["....a....", "...yyy...", "..yyyyy..", "..ywyyy..", "..ywyyy..", ".yyyyyyy.", "yyyyyyyyy", "AAAAAAAAA", "....a...."],
 '🎐': ["....s....", "..uuuuu..", ".uwuuuuu.", ".uuuuuuu.", "..uuuuu..", "....s....", "....s....", "...ccc...", "...ccc..."],
 '🪙': ["..aaaaa..", ".ayyyyya.", "ayywyyyya", "aywyAyyya", "ayyyAyyya", "ayyyAyyya", "ayyyyyyAa", ".ayyyyAa.", "..aaaaa.."],
 '🧸': ["NN...NN..", "NmNNNmN..", ".NNNNNN..", ".NkNNkN..", ".NNmmNN..", "..NmkN...", ".NNNNNNN.", "NNmmmmNNN", ".NN..NN.."],
 '🪴': ["..g.g.g..", ".gGg.gGg.", "..gLgLg..", "...gGg...", "....G....", ".ooooooo.", "..ooooo..", "..oHooo..", "...ooo..."],
 '🍳': [".........", "..sssss..", ".sswwwss.", ".swwyywss", ".swwyywsk", ".sswwwss.", "..sssss..", ".........", "........."],
 '🥕': [".....g.g.", "......gg.", ".....oo..", "....ooo..", "...oHoo..", "..oooo...", ".oHoo....", ".oo......", "o........"],
 '🍯': ["..nnnnn..", "...ccc...", ".AyyyyyA.", "AyywyyyyA", "AyywyyyyA", "AyyyyyyyA", "AyyyyyyyA", ".AyyyyyA.", "..AAAAA.."],
 '🎁': ["..r...r..", "...r.r...", "ppppppppp", "ppppryppp".replace('y', 'r'), "ppppppppp", ".pppvppp.", ".pppvppp.", ".pppvppp.", ".pppvppp."],
 '🏆': ["aaaaaaaaa", "ayyyyyyya", ".ayywyya.", ".ayyyyya.", "..ayyya..", "...aya...", "....a....", "...aaa...", "..nnnnn.."],
 '✉': [".........", "ccccccccc", "cscccccsc", "ccscccscc", "cccscsccc", "ccccscccc", "ccccccccc", "CCCCCCCCC", "........."],
 '📮': ["..rrrrr..", ".rrrrrrr.", "rrkkkkkrr", "rrrrrrrrr", "rrrrrrrrr", "rrrcccrrr", "rrrrrrrrr", "rrrrrrrrr", "...sss..."],
 '🎉': [".y...p.b.", "...r.....", ".p....y..", "....aa.r.", "...ayya..", "..ayyyb..", ".ayyyy...", "ayyy.....", "aaa......"],
 '🐝': [".....uu..", "...uuwu..", "..yykuu..", ".yykyyk..", "kyykyyky.", ".yykyyk..", "..yykyy..", "....k....", "........."],
 '🐞': ["...kkk...", "..k.k.k..", ".rrrkrrr.", "rrkrkrkrr", "rrrrkrrrr", "rkrrkrrkr", ".rrrkrrr.", "..rrkrr..", "........."],
 '🐛': [".........", ".......k.", "..gg.ggk.", ".gGggGggg", "gGgGggGgg", "g.g.g.g.g", ".........", ".........", "........."],
 '🐌': [".........", "...NNN...", "..NmmmN..", ".NmNNmN.k", ".NmNmmNkk", ".NmmmNmmm", "mmmmmmmm.", ".........", "........."],
 '🌻': ["..y.y.y..", ".yyyyyyy.", "yyynnnyyy", ".yynNnyy.", "yyynnnyyy", ".yyyyyyy.", "..y.g.y..", "...ggg...", "....g...."],
 '🌹': ["..rrrr...", ".rdrrdr..", ".rrdrrr..", "..rrrr...", "...g..g..", "...g.gg..", "..gg.g...", "...g.....", "...g....."],
 '🎈': ["..rrrr...", ".rwrrrr..", ".rwrrrr..", ".rrrrrr..", "..rrrr...", "...rr....", "....s....", ".....s...", "....s...."],
 '👋': ["..z.z....", ".zz.zz...", ".zz.zz.z.", ".zzzzzzz.", "zzzzzzzz.", ".zzzzzz..", ".zzzzzz..", "..zzzz...", "........."],
 '🙂': ["..yyyyy..", ".yyyyyyy.", "yyykyykyy", "yyyyyyyyy", "ypyyyyypy", "yykyyykyy", "yyykkkyyy", ".yyyyyyy.", "..yyyyy.."],
 '😊': ["..yyyyy..", ".yyyyyyy.", "yykyyykyy", "yyyyyyyyy", "ypyyyyypy", "yykyyykyy", "yyykkkyyy", ".yyyyyyy.", "..yyyyy.."],
 '🏪': ["rwrwrwrwr", "rwrwrwrwr", ".ccccccc.", ".cbbcnnc.", ".cbbcnnc.", ".cccc nc.".replace(' ', 'n'), ".ccccnnc.", "sssssssss", "........."],
 '☁': [".........", "...SSS...", "..SwwwS..", ".SwwwwwS.", "SwwwwwwwS", "SwwwwwwwS", ".SSSSSSS.", ".........", "........."],
 '🌧': ["...SSS...", ".SSwwwS..", "SwwwwwwS.", "SwwwwwwwS", ".SSSSSSS.", ".b..b..b.", "b..b..b..", ".b..b..b.", "........."],
 '⚙': ["...s.s...", ".s.sss.s.", "..sSSSs..", "ssS...Sss", ".sS...Ss.", "ssS...Sss", "..sSSSs..", ".s.sss.s.", "...s.s..."],
 '🕯': ["....o....", "...oyo...", "....y....", "...ccc...", "...cCc...", "...ccc...", "...cCc...", "..sssss..", "........."],
 '🥔': [".........", "...hhh...", "..hHhhh..", ".hhhhHhh.", ".hhHhhhh.", ".hhhhhHh.", "..hhHhh..", "...hhh...", "........."],
 '🧅': ["....g....", "...gg....", "....g....", "...ccc...", "..cCccc..", ".ccCcccc.", ".cccCccc.", "..cccCc..", "...nnn..."],
 '🎃': ["....G....", "....n....", ".ooooooo.", "ooHooHooo", "oooooooHo", "oHoooHooo", "ooooooooo", ".oHoooHo.", "..ooooo.."],
 '🥬': ["..g.g.g..", ".gLgLgLg.", "gLggLggLg", "ggLgggLgg", ".gggLggg.", "..gLgLg..", "...ggg...", "...LgL...", "....g...."],
 '🌾': ["...y.y...", "..y.y.y..", "...yyy...", "..y.y.y..", "...yyy...", "....G....", "....G....", "...GGG...", "....G...."],
 '🏮': ["....i....", "..iiiii..", ".rrrrrrr.", "rrryyyrrr", "rrryyyrrr", "rrryyyrrr", ".rrrrrrr.", "..iiiii..", "....o...."],
}
ALIASES = {'❤️': '❤', '♥️': '♥', '🖌️': '🖌', '☀️': '☀', '⚙️': '⚙'}


def icon(ch):
    rows = G.get(ch)
    if not rows:
        return None
    s = Spr(11, 11)
    s.stamp(1, 1, [r.ljust(9, '.')[:9] for r in rows], K)
    s.outline('out')
    return s


def build(sheet):
    for ch in G:
        sp = icon(ch)
        sheet.add('icon:' + ch, sp, ay=11)
