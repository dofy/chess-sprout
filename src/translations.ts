// Lesson and annotation text only. Game records keep their original notation.
export const translations: Record<string, string> = {
  '先沿底边找字母，再顺着这一列找到对应的数字。':
    'Find the letter on the bottom edge, then follow the file to the numbered rank.',
  认识棋盘: 'Meet the board',
  '棋盘有 8 列、8 行，共 64 格。面向白方，底边从左到右是 a 到 h，左边从下到上是 1 到 8。右下角是浅色格。':
    'There are 64 squares in eight files and eight ranks. From White’s side, files run a to h from left to right and ranks run 1 to 8 from bottom to top. The near right corner is light.',
  '字母定列，数字定行。无论哪方在下面，每个格子的名字都不变。':
    'A letter names the file and a number names the rank. Flipping the board never changes a square’s name.',
  找到中心四格: 'The four central squares',
  '在中心，马能跳向最多 8 个格子，在角落却只有 2 个。用兵占领中心，或用马和象控制它，能让自己的棋子更容易调动。':
    'A knight can reach eight squares from the center but only two from a corner. Occupy the center with pawns or control it with knights and bishops to give your pieces room.',
  '开局要优先考虑这四格。控制一个格子也可以靠远处的棋子。':
    'Watch these four squares in the opening. A piece can control a square from a distance.',
  摆好你的棋子: 'Set up the pieces',
  '双方各有 16 枚棋子。第二排摆 8 个兵，底线从两端向中间是车、马、象。后占同色格，王站在旁边。找出白后、白王、黑后和黑王。':
    'Each player has 16 pieces. Put eight pawns on the second rank. From each corner place a rook, knight and bishop. The queen starts on her own color, the king beside her. Find both queens and kings, White first.',
  '记住白后在浅格 d1，黑后在深格 d8，两王都在 e 列。':
    'White’s queen starts on the light d1 square and Black’s on dark d8. Both kings start on the e-file.',
  白方先走: 'White moves first',
  '白方先行，双方轮流走，每次走一步。敌子可以被吃掉，己方棋子不能重叠。试着把白王前的兵向前推两格。':
    'White starts. Players alternate, one move at a time. You can capture enemy pieces, but two of your pieces cannot share a square. Advance White’s king pawn two squares.',
  '先选 e2 兵，再点 e4。': 'Select the pawn on e2, then e4.',
  '兵从起点出发时可以走两格。现在轮到黑方。':
    'A pawn can advance two squares on its first move. Black moves next.',
  怎样才算赢: 'How do you win?',
  '王受到攻击叫将军。被将军的一方必须立即解除威胁。无论怎样走都不能解除将军，就叫将死。国际象棋的获胜目标是什么？':
    'An attack on the king is check. You must escape check immediately. If no move gets the king out of check, it is checkmate. What is the object of chess?',
  吃掉所有的兵: 'Capture all the pawns',
  将死对方的王: 'Checkmate the other king',
  先把兵送到底线: 'Reach the last rank with a pawn first',
  '将死时棋局立即结束，双方不会实际吃掉王。对方认输也能获胜。':
    'Checkmate ends the game immediately. The king stays on the board. You also win if your opponent resigns.',
  交换划算吗: 'Is the trade worth it?',
  '估算子力时，兵约 1 分，马和象各 3 分，车 5 分，后 9 分。王不能交换。只看子力，用一匹马换到什么赚得最多？':
    'A pawn is worth about 1 point, a knight or bishop 3, a rook 5 and a queen 9. The king cannot be traded. Which trade for your knight gains the most material?',
  两个兵: 'Two pawns',
  一只象: 'A bishop',
  一辆车: 'A rook',
  '车比马约多 2 分。实战还要看王是否安全、棋子是否活跃。':
    'A rook is worth about two points more than a knight. Also consider king safety and piece activity.',
  看懂棋谱: 'Read chess notation',
  'K 是王，Q 是后，R 是车，B 是象，N 是马，兵省略字母。x 表示吃子，+ 是将军，# 是将死。请照谱走 Nf3。':
    'K means king, Q queen, R rook, B bishop and N knight. Pawns have no letter. An x marks a capture, + check and # mate. Play Nf3.',
  'N 代表马，f3 是终点。': 'N denotes the knight. Its destination is f3.',
  '棋谱通常只写终点。两枚同类棋子都能到达时，会补充起始列或行。':
    'Usually only the destination is given. If two identical pieces can move there, the starting file or rank can tell them apart.',
  兵的直行: 'Pawns move forward',
  '白兵向第 8 行前进。第一步可以走一格，也可以连续走两格，中间不能有子。之后每次只能前进一步，不能后退。把 d 兵送入中心。':
    'White pawns head for rank 8. A pawn can move one or two clear squares on its first move, then one at a time. It cannot move backward. Put the d-pawn in the center.',
  '选 d2 兵，向前两格。': 'Move the d2 pawn forward two squares.',
  '兵无法跳过挡路的棋子。黑兵则往第 1 行前进。':
    'Pawns cannot jump over other pieces. Black’s pawns head for rank 1.',
  兵的斜吃: 'Pawns capture diagonally',
  '兵前面的格子被挡住时，仍可斜向前吃一格。请吃掉黑马。':
    'Even when blocked, a pawn can capture one square diagonally forward. Take the black knight.',
  'e4 兵正前方被挡住，看看左前方。': 'The e4 pawn is blocked ahead. Look diagonally left.',
  'exd5 表示从 e 列斜着吃到 d5。': 'exd5 means the pawn on the e-file captured on d5.',
  车走直线: 'Rooks move in straight lines',
  '车可以水平或竖直走任意格，不能转弯或跳子。请用车吃掉黑象。':
    'A rook moves any distance along a rank or file. It cannot turn or jump. Capture the black bishop.',
  '沿 c 列向上看。': 'Look up the c-file.',
  '没有兵阻挡的开放线很适合车。': 'Rooks thrive on open files with no pawns in the way.',
  象走斜线: 'Bishops move diagonally',
  '象可以沿对角线走任意格，不能跳子。每只象一生都在同一种颜色的格子上。用象吃掉远处的黑车。':
    'Bishops move any distance along a diagonal without jumping. Each bishop stays on one color throughout the game. Capture the distant black rook.',
  '从 b2 沿深色斜线走到 f6。': 'Follow the dark diagonal from b2 to f6.',
  '两只象各控制一种颜色，配合起来能覆盖整个棋盘。':
    'With a bishop on each color, the pair can reach both colors of square.',
  马走日字: 'The knight’s L-shaped move',
  '马沿一个方向走两格，再垂直转一格。它可以跳过棋子，落点必须为空格或有对方棋子。把王翼马跳到 f3。':
    'A knight moves two squares in one direction and one at right angles. It can jump over pieces and land on an empty square or an enemy. Move the kingside knight to f3.',
  '从 g1 向前两格，再向左一格。': 'From g1 go two squares forward and one left.',
  '马每次都会从深格跳到浅格，或从浅格跳到深格。': 'A knight changes square color on every move.',
  后的威力: 'The power of the queen',
  '后可以像车一样走横线和竖线，也可以像象一样走斜线。一次只能沿一条直线走。吃掉黑车并将军。':
    'The queen moves along ranks and files like a rook or diagonals like a bishop. Keep to one line per move. Take the black rook with check.',
  '沿 d2 到 h6 的斜线。': 'Follow the diagonal from d2 to h6.',
  '后在 h6 沿 h 列攻击黑王。后不能像马那样跳跃。':
    'On h6 the queen checks along the h-file. A queen cannot jump like a knight.',
  王的安全: 'Keep your king safe',
  '王可以向八个方向走一格，但不可以走进对方的攻击范围。两个王不能相邻。请吃掉没有保护的黑车。':
    'The king moves one square in any direction, but never into attack. Kings cannot stand next to one another. Capture the undefended black rook.',
  '从 d2 向右前方走一步。': 'Move one square diagonally forward and right from d2.',
  '王在残局中也能亲自参与进攻，吃子之前始终要检查目标格是否安全。':
    'The king can help attack in an endgame. Always check that the destination is safe before capturing.',
  解除将军: 'Escape check',
  '被将军时有三种解法，移王、吃掉攻击者、垫子挡住攻击。请用象挡住黑车，保留王的位置。':
    'You can move the king, capture the attacker or block the line. Keep the king where it is and block the black rook with your bishop.',
  '把象放到王和车之间。': 'Place the bishop between the king and rook.',
  '马的将军无法用垫子阻挡，因为马会跳跃。': 'A knight jumps, so you cannot block a knight check.',
  短易位: 'Castle kingside',
  '王和这侧的车都没动过，中间没有棋子，王当前、经过和到达的格子都没被攻击，才能易位。向右移动白王两格。':
    'Neither king nor rook may have moved. The path between them must be clear. The king cannot start in check or cross or land on an attacked square. Move White’s king two squares right.',
  '点 e1，再点 g1。车会自动移动。': 'Select e1 then g1. The rook moves automatically.',
  '王落在 g1，车落在 f1。易位是一步棋。': 'The king reaches g1 and the rook f1, all in one move.',
  长易位: 'Castle queenside',
  '长易位同样让王走两格，后翼车跨过王停在旁边。王和车之间三格都要空，但 b1 被攻击不妨碍白方长易位。向后翼易位。':
    'The king moves two squares and the queenside rook crosses over to stand beside it. All three squares between them must be clear. White can still castle if b1 is attacked. Try it.',
  '将 e1 的王移动到 c1。': 'Move the king from e1 to c1.',
  '长易位后王在 c1，车在 d1，留意 a 兵是否安全。':
    'After castling the king is on c1 and the rook on d1. Watch the a-pawn.',
  能穿过将军吗: 'Can you castle through check?',
  '黑车控制 f1，白王和右侧的车都从没走过。白方现在可以短易位吗？':
    'A black rook controls f1. White’s king and kingside rook have never moved. Can White castle kingside now?',
  '可以，终点安全就行': 'Yes, only the destination must be safe',
  '不行，王会经过被攻击的 f1': 'No, the king would cross the attacked f1 square',
  '王不能借易位躲避将军，也不能穿过被攻击的格子。':
    'You cannot castle out of check or through an attacked square.',
  吃过路兵: 'En passant',
  '黑兵刚从 d7 一次走到 d5，经过了白兵可以攻击的 d6。只有紧接着的这一步，你可以假装它只走了一格来吃它。':
    'Black just pushed d7 to d5, passing through d6 where your pawn could capture. On this move only, you can capture as if Black had moved one square.',
  '移动 e5 的兵到空格 d6。': 'Move the pawn from e5 to the empty d6 square.',
  '你的兵落到 d6，d5 的黑兵离开棋盘。错过这一回合就不能再吃过路兵。':
    'Your pawn reaches d6 and the black pawn on d5 is removed. This capture was available only on your immediate reply.',
  兵的升变: 'Pawn promotion',
  '兵走到最后一行，必须立刻变为同色的后、车、象或马。即使原来的后还在也能再得到一个后。把兵升变成后。':
    'On the last rank a pawn must become a queen, rook, bishop or knight of its own color. You can have a second queen. Promote to a queen.',
  '走到 c8 后点选后。': 'Move to c8 and select the queen.',
  '通常选后，但有时升变为马能制造特殊的将军机会。':
    'A queen is usually best, though a knight can sometimes give a unique check.',
  逼和与将死: 'Stalemate or mate?',
  '轮到黑方。黑王没被将军，却没有任何合法着法，黑方也没有别的棋子能走。结果如何？':
    'Black to move. The king is safe but cannot move, and Black has no other legal move. What is the result?',
  白方将死: 'White has delivered checkmate',
  黑方可以跳过回合: 'Black skips a turn',
  '逼和，双方和棋': 'Stalemate, a draw',
  '无合法着法时先看王是否被攻击。被攻击是将死，没有被攻击则是逼和。':
    'With no legal moves, check whether the king is attacked. Check means mate. No check means stalemate.',
  其他和棋方式: 'Other ways to draw',
  '双方可协议和棋。相同局面出现三次，或连续 50 回合双方都没有动兵和吃子，通常可申请和棋。相同局面需要连续出现吗？':
    'Players can agree to a draw. You can usually claim one after the same position occurs three times or after 50 moves each without a pawn move or capture. Must the repetitions be consecutive?',
  不必连续: 'No, they can be separated',
  必须连续: 'Yes, they must be consecutive',
  '还要求轮到同一方且走棋权利相同。五次重复或 75 回合则自动和棋，最后一步将死优先。本站对战在三次或 50 回合时自动按和棋处理。':
    'The same player must be on move with the same rights. Five repetitions or 75 moves each make the draw automatic, unless the last move mates. Here we automatically draw at three or 50.',
  马的双攻: 'Knight fork',
  '双攻是用一枚棋子同时威胁两个目标。先用马将军，再拿下皇后。':
    'A fork attacks two targets at once. Check with your knight, then take the queen.',
  '找出能同时攻击 h8 和 d8 的马位。': 'Find a square from which a knight attacks both h8 and d8.',
  '黑王必须应将。白马离开 f7 时又让 c4 的象将军，这也是一次闪将。':
    'Black must answer the check. When the knight leaves f7, the bishop on c4 delivers a discovered check too.',
  闪将: 'Discovered check',
  '移开前面的棋子，露出后面的攻击叫闪击。试着让没移动的棋子将军，趁机赢后。':
    'Move one piece to reveal an attack by another. Give check with the piece that stays put and win the queen.',
  '白车和黑王在同一列，挡路的象移开后能攻击哪里？':
    'The white rook and black king share a file. What can the bishop attack when it moves out of the way?',
  '白车将军时，黑后没时间吃掉 b7 的象。':
    'The rook’s check gives Black no time to take the bishop on b7 with the queen.',
  绝对牵制: 'Absolute pin',
  '一枚棋子如果移动就会让己方王被将军，这种移动不合法。看看黑马身后是谁，试着安全吃车。':
    'It is illegal to expose your own king to check. Look behind the black knight, then capture the rook safely.',
  '黑马一旦离开 e5，白车就会攻击黑王。':
    'If the knight leaves e5, the white rook will attack the black king.',
  '黑马不能回吃。王一旦离开 e 列，别忘记重新检查马的攻击。':
    'The knight cannot recapture. Once the king leaves the e-file, reassess the knight’s threats.',
  牵制消失之后: 'When a pin ends',
  '黑王刚走到 f8，黑马重新获得了自由。沿原来的斜线把白象撤回安全的格子，同时保持对中心的控制。':
    'The black king just moved to f8, freeing the knight. Retreat the bishop along its diagonal to a safe square that still controls the center.',
  '在 d5、e4、g2 中任选一格。': 'Choose d5, e4 or g2.',
  'd5 瞄准 f7，e4 靠近中心，g2 能护王。对方走完后，重新判断威胁。':
    'd5 targets f7, e4 is central and g2 shelters your king. Recheck threats after every reply.',
  串击: 'Skewer',
  '当价值更高的棋子在前面时，可以先攻击它，迫使它让路。用将军赢得黑后。':
    'Attack a valuable piece in front and force it to move away. Check to win Black’s queen.',
  '黑王与黑后在同一条竖线上。': 'The black king and queen share a file.',
  '牵制让前面的棋子动不了，串击让前面的棋子不得不走。':
    'A pin holds the front piece in place. A skewer forces it away.',
  小兵捉双: 'Pawn fork',
  '兵也能双攻！用兵同时攻击两枚轻子，黑方撤象后吃掉马。':
    'Pawns can fork too! Attack both minor pieces. When Black retreats the bishop, take the knight.',
  '让白兵同时瞄准 c6 和 e6。': 'Aim your pawn at c6 and e6 together.',
  '双攻前要确认兵本身安全，尤其要看对方能否直接吃掉它。':
    'Make sure your pawn will be safe. Can your opponent simply capture it?',
  升变双攻: 'A fork by promotion',
  '白兵即将升变。找到一种既能将军又能攻击黑后的升变方式，再吃掉后。':
    'White is about to promote. Find a promotion that checks the king and attacks the queen, then capture the queen.',
  'd6 和 f6 都在马的攻击范围内。': 'A knight can attack both d6 and f6.',
  '升变为马能产生后无法制造的双攻。': 'Promoting to a knight creates a fork a queen cannot give.',
  王的对峙: 'Opposition',
  '两王沿直线中间隔一格，轮到走棋的一方必须让路。让白王走到黑王正前方，帮兵争取空间。':
    'With kings facing each other one square apart, the side to move must give way. Put your king in front of Black’s to gain space for your pawn.',
  '在 e 列向前一步，和黑王之间隔一格。': 'Step up the e-file, leaving one square between the kings.',
  '轮到黑王走。它不能向前靠近白王，只能退后或走向一侧。':
    'Black must move sideways or back. The king cannot step closer to White’s.',
  方形法则: 'The rule of the square',
  '黑兵向第 1 行冲刺。以它到升变格的距离为边长画正方形，白王一步进入这个范围才追得上。沿斜线靠近并追上它。':
    'The black pawn is racing toward rank 1. Imagine a square with its remaining path as one side. Step inside it diagonally to catch the pawn.',
  '往 e4、d3、c2 走，最后在 b2 守住升变格。':
    'Head for e4, d3 and c2, then guard the promotion square from b2.',
  '即使黑兵升变，白王也能立刻吃掉它。':
    'Even if Black promotes, White can capture the new piece immediately.',
  护送兵升变: 'Escort a pawn',
  '兵自己走会被王吃掉时，用自己的王护送。白王已经控制升变格，推进并升后。':
    'Use the king to escort a pawn that would otherwise be captured. White controls the promotion square. Advance and promote to a queen.',
  '白王在 b7，守住了 c8。': 'The king on b7 guards c8.',
  '后能控制大片空间。接下来限制对方王的活动，避免逼和。':
    'The queen covers a lot of space. Restrict the enemy king while avoiding stalemate.',
  双车阶梯杀: 'Ladder mate',
  '一辆车封住逃跑路线，另一辆车将军。交替前进，直到黑王退到底线。':
    'One rook cuts off escape while the other checks. Alternate them to drive the king to the back rank.',
  '先让 b 线的车去第 7 行。': 'Start by bringing the b-file rook to the seventh rank.',
  '两车分工，b7 车封住第 7 行，a8 车完成将死。':
    'The b7 rook seals off rank 7 and the a8 rook delivers mate.',
  单车杀王: 'Mate with a rook',
  '把王限制在底线，自己的王隔一格对峙。找出车的最后一步。':
    'The enemy king is stuck on the edge and your king holds the opposition. Find the rook’s finishing move.',
  '白王已经控制 d7、e7、f7。': 'Your king already controls d7, e7 and f7.',
  '单车需要王配合，车负责底线，王挡住逃跑方向。':
    'The rook needs your king. The rook controls the back rank while your king covers escape squares.',
  单后杀王: 'Mate with a queen',
  '后贴近对方王时需要保护。让白后在白王保护下贴脸将死。':
    'A queen next to the enemy king needs protection. Deliver a close-range mate backed by your king.',
  '找一个白王保护、又紧挨黑王的格子。': 'Find a square next to their king that your king protects.',
  '黑王不能吃后，也没有安全的逃跑格。': 'Black cannot take the queen or escape.',
  带着威胁出子: 'Develop with tempo',
  '黑方过早出后。出动后翼马，攻击皇后，争取多一个发展回合。':
    'Black brought the queen out too soon. Develop the queenside knight with an attack on the queen to gain time.',
  '用 b1 的马攻击 d5。': 'Attack d5 with the b1 knight.',
  '同一步兼顾出子与攻击。对方花时间撤后，你就能抢先完成部署。':
    'You developed a piece and attacked at once. While the queen retreats, you can get ahead in development.',
  中心突破的准备: 'Prepare a central break',
  '回到意大利开局。推进 c 兵一格，支援将来的 d4，同时给白象留一条撤退路线。':
    'Return to the Italian Game. Push the c-pawn one square to support d4 and give the bishop a retreat.',
  'c 兵的落点要能保护 d4。': 'The c-pawn needs to defend d4.',
  'c3 暂时占用了后翼马的常用格，因此之后常考虑 Nbd2。':
    'c3 occupies the queenside knight’s natural square. Nbd2 is often useful later.',
  抢占开放线: 'Claim the open file',
  '没有任何兵的列叫开放线。把白车放到中央唯一不被双方兵挡住的列上。':
    'A file with no pawns is open. Move a rook to the only central file clear of pawns.',
  '横向调车，找 d 列旁边的空列。': 'Slide the rook sideways to an open file next to the d-file.',
  '开放线是车进入敌阵的通道，尤其可以考虑入侵第 7 行。':
    'Open files let rooks enter enemy territory, especially the seventh rank.',
  将军前先算一手: 'Calculate before checking',
  '白象瞄准 f7。白方若立刻 Bxf7+，黑王能安全吃回这只象吗？':
    'White’s bishop targets f7. After an immediate Bxf7+, can the black king safely take it?',
  '能，白象没有同伴保护': 'Yes, the bishop is undefended',
  '不能，被将军只能逃跑': 'No, a king in check can only run',
  '先列出对方最强的回应。即使让黑王丧失易位权，这里用象换兵也不划算。':
    'Always look for the strongest reply. Taking away castling rights does not justify losing a bishop for a pawn here.',
  给王留扇窗: 'Give the king breathing room',
  '白王被自己的三个兵堵在底线。黑方威胁下一步 Ra1#。请用 h 兵给白王打开一个逃跑格。':
    'White’s three pawns trap the king on the back rank. Black threatens Ra1#. Use the h-pawn to make an escape square.',
  '向前移动 h2 兵，让出 h2 格。': 'Push the h2 pawn to clear h2.',
  '小小的一步就能预防底线将死，若黑车将军，王可以去 h2。':
    'One small move prevents back-rank mate. If the rook checks, your king can escape to h2.',
  后车合围: 'Queen and rook net',
  双车封锁: 'Two-rook blockade',
  象后联手: 'Bishop and queen team',
  马守角落: 'Knight in the corner',
  自堵退路: 'Trapped by friendly pieces',
  远程配合: 'Long-range support',
  底线追击: 'Back-rank chase',
  三子协力: 'Three pieces combine',
  贴身将军: 'Close-range check',
  跨越长斜线: 'Across the long diagonal',
  封住边路: 'Seal the flank',
  后车搭档: 'Queen and rook partners',
  各司其职: 'Sharing the work',
  斜线封锁: 'Diagonal blockade',
  马后配合: 'Knight and queen',
  破除阻挡: 'Remove the obstacle',
  边角围捕: 'Corner trap',
  后方支援: 'Support from behind',
  阶梯进攻: 'Climb the ladder',
  闪将开路: 'Open a discovered check',
  '找到一步将死。先数对方王的逃生格，再检查将军的棋子会不会被吃，或被别的棋子挡住。':
    'Find mate in one. Count the king’s escape squares, then check whether the attacker can be captured or the check blocked.',
  '在你的两次走棋之内将死对手，中间对方会应一手。先想好每种防守之后的收尾，再走第一步。':
    'Force mate in two moves with one reply in between. Find a finish for every defense before playing your first move.',
  '留意对方王能退到哪里。': 'Look for the king’s escape squares.',
  '王正在被将军，无法逃走，也没有棋子能挡住或吃掉攻击者。':
    'The king is in check and cannot escape. No piece can block or capture the attacker.',
  初识国际象棋: 'Chess basics',
  '棋盘、摆法与胜负目标': 'The board, setup and goal',
  棋子走法: 'Piece movement',
  认识六种棋子的本领: 'Meet all six pieces',
  规则与特殊走法: 'Special rules',
  '将军、易位、升变与和棋': 'Check, castling, promotion and draws',
  常见开局: 'Openings',
  '执白执黑，读懂每一步': 'Understand both sides of each move',
  '这是常见的一条示范路线，实战中对手还有其他应法。':
    'This is one common line. Your opponent has other options.',
  基础战术: 'Basic tactics',
  '双攻、牵制、闪击与串击': 'Forks, pins, discoveries and skewers',
  一步杀: 'Mate in one',
  '看准机会，一击将死': 'Find the finishing move',
  两步杀: 'Mate in two',
  '预判防守，算出下一手': 'Anticipate the reply and finish',
  残局入门: 'Endgames',
  兵的升变与基础杀王法: 'Promotion and basic mates',
  实战策略: 'Practical strategy',
  '主动出子，保护自己的王': 'Develop your pieces and protect your king',
  意大利开局: 'Italian Game',
  '小中心也能稳。马象先出动，短易位后再准备 c3 和 d4。':
    'A modest center can be solid. Bring out the knight and bishop, castle kingside, then prepare c3 and d4.',
  '王兵走两格，占中心，给王翼象让路。黑方也用王兵争中心。':
    'Push the king pawn two squares to take space and free the kingside bishop. Black contests the center in return.',
  '马出动时攻击 e5，黑马出来保护它。':
    'Develop the knight with an attack on e5. Black brings out a knight to defend it.',
  '白象对准 f7，黑象也瞄准你的 f2。只有王保护它们，暂时别急着吃。':
    'Your bishop eyes f7, Black’s eyes f2. Only the kings protect those pawns. Hold off on capturing.',
  '支撑 e4，打开后翼象。黑马也开始攻击 e4。':
    'Support e4 and open the queenside bishop’s diagonal. Black attacks e4 with a knight.',
  '把王送到 g1。之后可以 c3 支援 d4，用中心兵争空间。':
    'Tuck the king away on g1. Later c3 can support d4 to gain space in the center.',
  西班牙开局: 'Ruy Lopez',
  '向保护 e5 兵的马施压，让黑方决定如何应对。':
    'Put pressure on the knight defending e5 and make Black choose a response.',
  '打开后与象的通道。': 'Open lines for the queen and bishop.',
  '先攻击，再观察对方用什么保护 e5。': 'Attack and see how Black protects e5.',
  '攻击 c6 马，给 e5 制造间接压力。黑方边兵赶象。':
    'Pressure e5 indirectly by attacking the c6 knight. Black pushes a flank pawn to chase your bishop.',
  '留在同一条斜线上。直接换马吃兵可能被黑后反击。':
    'Stay on the same diagonal. Trading the bishop for the knight and grabbing the pawn allows the black queen to counterattack.',
  '先安顿王。接下来常用 Re1 保护 e4。': 'Get your king safe. Re1 is a common way to protect e4 next.',
  苏格兰开局: 'Scotch Game',
  '早早推 d 兵，打开中心，给子力更大的活动范围。':
    'Push the d-pawn early to open the center and give your pieces space.',
  '先把王兵送进中心。': 'Start with the king pawn in the center.',
  '攻击黑方中心兵，吸引黑马防守。': 'Attack the central pawn and draw Black’s knight into its defense.',
  '后兵直接挑战 e5，黑方接受交换。': 'Challenge e5 with the queen pawn. Black accepts the trade.',
  '用已经出动的马收回兵，注意黑马对 e4 的攻击。':
    'Recapture with the knight you developed. Notice the attack on e4.',
  '另一匹马加入防守，黑方用象牵制它。':
    'Bring the other knight into defense. Black pins it with a bishop.',
  维也纳开局: 'Vienna Game',
  '后翼马先出动，保留推 f 兵的可能。这里走稳健的双象路线。':
    'Develop the queenside knight first to keep the f-pawn free. Here we choose a solid bishop development.',
  '先占中心，准备出动轻子。': 'Claim the center to prepare your minor pieces.',
  '保护 e4，控制 d5。黑马立刻试探 e4。':
    'Protect e4 and control d5. Black’s knight tests e4 right away.',
  '对准 f7，黑方也出动后翼马。': 'Aim at f7. Black develops the queenside knight.',
  '用兵稳住 e4。接下来可以 Nf3 和短易位。':
    'Support e4 with a pawn. Nf3 and kingside castling can follow.',
  伦敦体系: 'London System',
  '先把黑格象放到兵链外，再筑起坚固的中心。':
    'Get the dark-squared bishop outside the pawn chain before building a solid center.',
  '用后兵占领中心，控制 e5。': 'Take the center with the d-pawn and control e5.',
  '趁 e 兵还没挡路，先发展这只象。': 'Develop this bishop before the e-pawn gets in its way.',
  '保护 d4，给另一只象开门。黑方从侧面攻击中心。':
    'Guard d4 and free your other bishop. Black attacks the center from the flank.',
  '用兵巩固 d4，留意 b2 兵。': 'Reinforce d4 with a pawn. Keep an eye on b2.',
  '马保护中心，之后可用 Bd3、Nbd2 和短易位。':
    'Defend the center with a knight. Bd3, Nbd2 and kingside castling can follow.',
  后翼弃兵: 'Queen’s Gambit',
  '用侧兵挑战中心兵。如果黑方不吃，就是拒后翼弃兵的一种。':
    'Challenge a central pawn with a flank pawn. Here Black chooses the Queen’s Gambit Declined.',
  '先让双方后兵在中心相遇。': 'The queen pawns meet in the middle.',
  '用 c 兵引诱黑方离开 d5。黑方用 e 兵稳固它。':
    'Offer the c-pawn to lure Black away from d5. Black supports d5 with the e-pawn instead.',
  '继续给 d5 压力，双方增加中心子力。':
    'Maintain pressure on d5 as both sides bring more pieces to the center.',
  '沿斜线牵制马和后，黑象插入，解除相对牵制。':
    'Pin the knight to the queen. Black interposes a bishop to break the pin.',
  '支援 d4，准备出动王翼象。': 'Support d4 and prepare to develop your kingside bishop.',
  英格兰开局: 'English Opening',
  '从侧翼控制 d5，给白象留一条长斜线。':
    'Control d5 from the flank and make room for the bishop on the long diagonal.',
  '先用侧兵控制 d5，让对方表明中心意图。':
    'Use a flank pawn to control d5. See what Black does in the center.',
  '马一起瞄准 d5。': 'Add the knight to the attack on d5.',
  '给白格象准备一个舒适的位置，黑方抢占中心。':
    'Prepare a home for your light-squared bishop. Black takes the center.',
  '交换中心兵，打开 c 线。': 'Exchange a central pawn and open the c-file.',
  '象沿长斜线增加对 d5 的压力，黑马后退。':
    'The bishop pressures d5 along the long diagonal. Black’s knight retreats.',
  西西里防御: 'Sicilian Defense',
  '你执黑。用 c 兵交换白方中心兵，换来不对称的反击机会。':
    'Play Black. Trade your c-pawn for White’s central pawn to create an unbalanced position with counterplay.',
  '从侧面控制 d4。双方的兵形从第一步开始就不同。':
    'Control d4 from the flank. The pawn structures differ from move one.',
  '控制 e5，也为后翼象留出口。': 'Control e5 and open a path for the queenside bishop.',
  '用 c 兵换掉对方的 d 兵，给自己的车留半开放线。':
    'Exchange your c-pawn for the d-pawn, creating a half-open file for your rook.',
  '出马攻击 e4，促使白方保护它。': 'Develop a knight against e4, prompting White to defend it.',
  '纳道尔夫变化的标志。限制白子跳到 b5，为后翼扩张做准备。':
    'The hallmark of the Najdorf. Deny White b5 and prepare to expand on the queenside.',
  法兰西防御: 'French Defense',
  '先用 e6 支持 d5，再攻击白方兵链的根部。':
    'Support d5 with e6, then strike at the base of White’s pawn chain.',
  '先准备 d5，代价是 c8 象的活动空间变小。': 'Prepare d5. Your c8 bishop will have less room for now.',
  '用后兵正面挑战 e4。': 'Use the d-pawn to challenge e4 directly.',
  '白方封闭中心，立即攻击支撑 e5 的 d4 兵。':
    'White closes the center. Attack d4, the pawn supporting e5.',
  '用马加入对 d4 的争夺。': 'Bring the knight into the struggle for d4.',
  '同时施压 d4 和 b2，后出动有明确目标。': 'Your queen has a clear job. Attack d4 and b2 together.',
  卡罗康防御: 'Caro-Kann Defense',
  '用 c 兵支撑 d5，保留白格象的出路。':
    'Support d5 with the c-pawn, keeping the light-squared bishop free.',
  '把 c 兵放在能保护 d5 的位置。': 'Move the c-pawn where it guards d5.',
  '进攻 e4，要求白方处理中心。': 'Attack e4 and ask White to resolve the center.',
  '先出象，别急着 e6 把它关住。': 'Get your bishop out before e6 closes the diagonal.',
  '巩固 d5。之后可以准备 c5，挑战白方兵链。':
    'Reinforce d5. Later prepare c5 to attack White’s pawn chain.',
  古印度防御: 'King’s Indian Defense',
  '让白方暂时占领中心，用王翼象和兵的反击来挑战它。':
    'Let White occupy the center, then challenge it with your kingside bishop and pawn breaks.',
  '先用马控制 e4。': 'Start by controlling e4 with the knight.',
  '准备在 g7 放置王翼象。': 'Make room for the kingside bishop on g7.',
  '象沿大斜线看向中心，等 f6 马让路。':
    'The bishop will see the center along the long diagonal once the f6 knight moves.',
  '先控制 e5，建立反击的支点。': 'Control e5 to set up a counterattack.',
  '王先入堡，再考虑 e5 或 c5。': 'Castle first, then consider e5 or c5.',
  俄罗斯防御: 'Petrov’s Defense',
  '白马攻击你的兵时，用对称反击争取平衡。':
    'When White attacks your pawn, counter symmetrically to seek equality.',
  '正面争夺中心。': 'Contest the center directly.',
  '黑马也攻击对方的王兵。': 'Attack White’s king pawn with your knight too.',
  '先赶走白马！立刻模仿吃兵会给白后制造战术机会。':
    'Chase White’s knight away first! Copying the capture immediately gives White’s queen tactical chances.',
  '现在才吃回中心兵。': 'Now recover the central pawn.',
  '支撑中心的马，准备出象和易位。':
    'Support your central knight and prepare to develop the bishop and castle.',
  歌剧院之局: 'The Opera Game',
  '墨菲执白 · 巴黎，1858 年。留意谁先把最后一枚轻子送上战场。':
    'Morphy plays White in Paris, 1858. Watch who gets the last minor piece into play first.',
  '白方趁黑方还没出子，立刻打开中心。': 'White opens the center before Black can develop.',
  '后出动时带着对 f7 的潜在威胁。': 'The queen enters play with a potential threat to f7.',
  '白后和白象一起对准 f7，后还盯着 b7。':
    'The queen and bishop eye f7 together. The queen also targets b7.',
  '墨菲没有急着吃 b7，先让另一匹马出动。': 'Morphy develops his other knight instead of grabbing b7.',
  '拆开后翼兵墙，让象能从 b5 将军。': 'Break up the queenside pawns so the bishop can check from b5.',
  '长易位同时把车送到 d 线。白方所有剩余子力都能参加进攻。':
    'Queenside castling brings the rook to the d-file. Every remaining white piece can join the attack.',
  '第二辆车接力，继续向 d7 施压。': 'The second rook takes over, keeping pressure on d7.',
  '弃后把最后一匹黑马从 d7 引开。': 'A queen sacrifice draws the last black knight away from d7.',
  '白车控制底线，g5 的象守着 d8。看看黑王自己的棋子挡住了哪些退路。':
    'The rook controls the back rank and the g5 bishop guards d8. Which escape squares do Black’s own pieces block?',
  长青之局: 'The Evergreen Game',
  '安德森执白对杜弗雷纳 · 1852 年。用伊文斯弃兵换取快速出子。':
    'Anderssen plays White against Dufresne in 1852. The Evans Gambit buys rapid development.',
  '白方送出 b 兵，吸引黑象走到能被 c 兵攻击的位置。':
    'White offers the b-pawn to lure the bishop to a square where the c-pawn can attack it.',
  '两步兵棋配合，白方抢到中心。': 'Two pawn moves work together to seize the center.',
  '象从侧翼对准 e7，压缩黑王易位的空间。':
    'The bishop targets e7 from the flank and makes castling harder for Black.',
  '马跳到 f6，将军并攻击黑后。': 'The knight leaps to f6 with check and an attack on the queen.',
  '后翼车来到 d 线，准备利用这条暂时被白象挡住的直线。':
    'The queenside rook reaches the d-file. The bishop blocks that file for now.',
  '白方把后送到 d7，引黑王走到车的攻击线上。':
    'White offers the queen on d7, drawing the black king into the rook’s line.',
  '象一走，d 线的车也在将军。这是双将，只能移王。':
    'Moving the bishop also uncovers a rook check. Only a king move can answer double check.',
  '白象封住最后的退路，黑王无处可逃。': 'The bishop seals the last escape square. The king is trapped.',
  双车: 'Two chariots',
  黑方: 'Black',
  和棋: 'Draw',
  马走日: 'The horse’s move',
  不能: 'No',
  不可以: 'No',
  可以: 'Yes',
  黑车: 'Black chariot',
}
