"""Pixel versions of the emoji the game draws in the world (activity bubbles, emotes, labels).
The pixel font swaps these in wherever in-world text contains one of these emoji."""
from kit import Spr

def icon(ch):
    s = Spr(11, 11)
    if ch == '🌱':
        s.vline(5, 4, 9, 'l1'); s.ellipse(3, 4, 2.5, 1.7, 'l2'); s.ellipse(8, 3, 2.5, 1.7, 'l3'); s.set(2, 3, 'l4'); s.set(8, 2, 'l4'); s.hline(3, 7, 10, 'w1')
    elif ch == '🐟':
        s.ellipse(4.5, 5.5, 4, 2.6, 'fb'); s.poly([(7, 5), (10, 2), (10, 9)], 'fb'); s.set(2, 4, 'eye'); s.hline(2, 6, 7, 'a1'); s.set(4, 4, 'gl2')
    elif ch == '🖌':
        s.line(2, 9, 7, 4, 'w2'); s.line(3, 9, 8, 4, 'w1'); s.rect(7, 1, 3, 4, 's3'); s.set(9, 0, 'fp'); s.set(8, 0, 'fp'); s.set(1, 10, 'fp')
    elif ch == '💬':
        s.rect(1, 1, 9, 6, 'fw'); s.set(0, 2, 'fw'); s.set(0, 5, 'fw'); s.set(10, 2, 'fw'); s.set(10, 5, 'fw'); s.set(2, 7, 'fw'); s.set(2, 8, 'fw'); s.set(3, 7, 'fw')
        for x in (3, 5, 7):
            s.set(x, 4, 's2')
    elif ch == '☕':
        s.rect(2, 4, 6, 5, 'fw'); s.hline(2, 7, 4, 'w1'); s.set(8, 5, 'fw'); s.set(9, 6, 'fw'); s.set(8, 7, 'fw'); s.hline(1, 9, 9, 's2')
        s.set(4, 1, 's3'); s.set(5, 2, 's3'); s.set(6, 1, 's3')
    elif ch == '↓':
        s.vline(5, 1, 8, 'w1'); s.hline(2, 8, 6, 'w1'); s.hline(3, 7, 7, 'w1'); s.hline(4, 6, 8, 'w1'); s.set(5, 9, 'w1')
    elif ch == '🍞':
        s.ellipse(5.5, 4, 4.5, 3, 'h2'); s.rect(1, 4, 10, 5, 'h2'); s.hline(2, 9, 2, 'h3'); s.hline(1, 10, 8, 'h1'); s.set(3, 5, 'warm2'); s.set(7, 4, 'warm2')
    elif ch == '📖':
        s.rect(1, 2, 4, 7, 'fw'); s.rect(6, 2, 4, 7, 'fw'); s.vline(5, 2, 9, 'w1'); s.hline(1, 9, 9, 'r1')
        for y in (4, 6):
            s.hline(2, 3, y, 's2'); s.hline(7, 8, y, 's2')
    elif ch == '🍑':
        s.ellipse(5.5, 6, 4.5, 4, 'fo'); s.ellipse(4, 5, 2, 2, 'b2'); s.vline(6, 3, 8, 'h1'); s.set(6, 1, 'w1'); s.ellipse(8, 1.5, 2, 1, 'l2')
    elif ch == '🍓':
        s.poly([(1, 3), (10, 3), (5.5, 10)], 'fr'); s.hline(2, 9, 2, 'l2'); s.set(4, 1, 'l2'); s.set(6, 1, 'l2')
        for (x, y) in [(3, 4), (6, 4), (8, 5), (5, 6), (4, 7), (6, 8)]:
            s.set(x, y, 'fy')
    elif ch == '📚':
        s.rect(1, 7, 9, 2, 'r2'); s.rect(2, 5, 8, 2, 't2'); s.rect(1, 3, 8, 2, 'h2'); s.hline(1, 8, 4, 'h1'); s.hline(2, 9, 6, 't1'); s.hline(1, 9, 8, 'r1')
    elif ch == '🥨':
        s.ellipse(3.5, 5, 2.5, 2.6, 'h1'); s.ellipse(7.5, 5, 2.5, 2.6, 'h1'); s.ellipse(3.5, 5, 1.2, 1.2, None); s.set(3, 5, (0, 0, 0, 0)); s.set(7, 5, (0, 0, 0, 0))
        s.line(2, 8, 8, 2, 'h0'); s.set(4, 4, 'fw'); s.set(8, 6, 'fw')
    elif ch in ('🌷', '🌼', '🌸'):
        s.vline(5, 6, 10, 'l1'); s.set(4, 8, 'l2'); s.set(6, 9, 'l2')
        if ch == '🌷':
            s.rect(3, 2, 5, 4, 'fp'); s.set(3, 1, 'fp'); s.set(5, 1, 'fp'); s.set(7, 1, 'fp'); s.set(4, 3, 'b3')
        else:
            col = 'fy' if ch == '🌼' else 'b2'
            for dx, dy in ((0, -2), (-2, 0), (2, 0), (0, 2), (-1, -1), (1, 1), (1, -1), (-1, 1)):
                s.set(5 + dx, 4 + dy, col)
            s.set(5, 4, 'h1' if ch == '🌼' else 'fy')
    elif ch == '🏮':
        s.rect(3, 2, 5, 7, 'fr'); s.vline(3, 3, 7, 'r1'); s.hline(3, 7, 1, 'iron'); s.hline(3, 7, 9, 'iron'); s.set(5, 0, 'iron'); s.rect(5, 4, 1, 3, 'warm2')
    elif ch == '🦋':
        s.ellipse(3, 4, 2.6, 2.8, 'fo'); s.ellipse(8, 4, 2.6, 2.8, 'fo'); s.ellipse(3, 8, 1.8, 1.6, 'h1'); s.ellipse(8, 8, 1.8, 1.6, 'h1'); s.vline(5, 3, 9, 'out2')
    elif ch == '👣':
        s.ellipse(3, 7, 1.6, 2.4, 'w1'); s.ellipse(7.5, 4, 1.6, 2.4, 'w1'); s.set(2, 4, 'w1'); s.set(4, 4, 'w1'); s.set(7, 1, 'w1'); s.set(9, 1, 'w1')
    elif ch in ('❤', '💕', '💗', '♥', '💖'):
        rows = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."]
        s.stamp(2, 2, rows, {'#': 'fp'}); s.set(3, 3, 'b3')
        if ch == '💕':
            s.set(9, 1, 'b2'); s.set(10, 2, 'b2'); s.set(9, 2, 'b2')
    elif ch == '✨':
        for (cx, cy, r) in ((4, 5, 3), (8, 2, 1), (8, 8, 1)):
            s.hline(cx - r, cx + r, cy, 'fy'); s.vline(cx, cy - r, cy + r, 'fy')
        s.set(4, 5, 'fw')
    elif ch == '💤':
        s.hline(2, 6, 3, 'fb'); s.line(6, 3, 2, 7, 'fb'); s.hline(2, 6, 7, 'fb'); s.hline(7, 9, 1, 'gl1'); s.set(8, 2, 'gl1'); s.hline(7, 9, 3, 'gl1')
    elif ch == '🎨':
        s.ellipse(5.5, 5.5, 4.5, 4, 'w4'); s.set(3, 3, 'fr'); s.set(6, 2, 'fy'); s.set(8, 4, 'fb'); s.set(3, 6, 'l2'); s.ellipse(7, 7, 1, 1, (0, 0, 0, 0))
    elif ch == '🎣':
        s.line(1, 10, 8, 1, 'w1'); s.line(8, 1, 9, 6, 's3'); s.ellipse(9, 7.5, 1.5, 1.5, 'fr')
    elif ch == '🍰':
        s.poly([(1, 9), (9, 9), (9, 4), (1, 6)], 'linen'); s.hline(1, 9, 7, 'fp'); s.set(5, 3, 'fr'); s.set(5, 2, 'l2')
    elif ch in ('🌟', '⭐'):
        rows = ["...#...", "...#...", "#######", ".#####.", "..###..", ".##.##.", "#.....#"]
        s.stamp(2, 2, rows, {'#': 'fy'}); s.set(5, 4, 'fw')
    elif ch == '🪁':
        s.poly([(5, 0), (10, 4), (5, 8), (0, 4)], 'fb'); s.line(5, 0, 5, 8, 'gl1'); s.line(0, 4, 10, 4, 'gl1'); s.poly([(5, 0), (10, 4), (5, 4)], 'fy')
        s.set(5, 9, 'fr'); s.set(4, 10, 'fr'); s.set(6, 10, 'fr')
    elif ch in ('🎵', '🎶'):
        s.vline(7, 1, 7, 'out2'); s.hline(7, 9, 1, 'out2'); s.ellipse(5.5, 8, 2, 1.6, 'out2')
    else:
        return None
    s.outline('out')
    return s

ICONS = ['🌱', '🐟', '🖌', '💬', '☕', '↓', '🍞', '📖', '🍑', '🍓', '📚', '🥨', '🌷', '🌼', '🌸', '🏮', '🦋', '👣',
         '❤', '💕', '💗', '♥', '💖', '✨', '💤', '🎨', '🎣', '🍰', '🌟', '⭐', '🎵', '🎶', '🪁']

def build(sheet):
    import icons_ui
    for ch in icons_ui.G:
        if ch not in ICONS:
            sheet.add('icon:' + ch, icons_ui.icon(ch), ay=11)
    for ch in ICONS:
        sp = icon(ch)
        if sp:
            sheet.add('icon:' + ch, sp, ay=11)
