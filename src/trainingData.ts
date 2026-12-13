import type { Decision, Ending, Reference } from './training.ts'

const italian: Reference = {
  name: ['Chess Trap Guide · 意大利开局', 'Chess Trap Guide · Italian Game'],
  url: 'https://chesstrapguide.com/learn/openings/italian-game/',
}
const knights: Reference = {
  name: ['Chess Trap Guide · 炸肝攻击', 'Chess Trap Guide · Fried Liver Attack'],
  url: 'https://chesstrapguide.com/trap/fried-liver-attack/',
}
const start = 'e4 e5 Nf3 Nc6 Bc4'
const two = start + ' Nf6 Ng5'
const fork = two + ' d5 exd5'
const quiet = start + ' Bc5 d3 Nf6 c3 d6 O-O O-O Re1 a6'
export const decisions: Decision[] = [
  {
    id: 'co-shilling',
    source: italian,
    title: ['布莱克本陷阱 · 免费的兵？', 'Blackburne Shilling · A free pawn?'],
    setup: start + ' Nd4',
    question: [
      '黑马离开 c6，e5 兵没人保护了。怎样避开黑后反击，同时消除中路压力或继续出子？',
      'The knight left c6. Can you trade it off or finish developing without exposing yourself to the queen?',
    ],
    hint: [
      '看看 f3 马能换掉谁，也可以让王先安全。',
      'Look for a knight trade, or get the king to safety.',
    ],
    options: [
      {
        line: 'Nxd4 exd4 c3',
        why: [
          '先换掉突入的马，再用 c 兵挑战 d4，黑后没有攻击马的机会。',
          'Exchange the intruding knight, then undermine d4 with the c-pawn. There is no loose knight for the queen to attack.',
        ],
      },
      {
        line: 'O-O',
        why: [
          '易位后王躲在兵后，车来到 f1。e5 那个兵可以先留着。',
          'Your king is behind its pawns and the rook comes to f1. Leave e5 alone for now.',
        ],
      },
      {
        line: 'Nc3',
        why: [
          '补出后翼马，支援 e4。黑马若在 f3 交换，白后可以吃回。',
          'Develop the queenside knight to guard e4. Your queen can recapture on f3.',
        ],
      },
      {
        line: 'Nxe5 Qg5',
        caution: true,
        why: [
          '黑后同时瞄准 e5 的马和 g2 的兵。只算到吃兵，就会漏掉这次双攻。',
          'The queen attacks the knight on e5 and the g2 pawn together. Check the reply before counting the pawn.',
        ],
      },
    ],
  },
  {
    id: 'co-center',
    source: italian,
    title: ['慢意大利 · 何时打开中心', 'Quiet Italian · Open the center'],
    setup: quiet,
    question: [
      '白方已经易位，车也护住了 e4。哪一步兵能同时攻击象和兵？',
      'Your king is safe and the rook protects e4. Which pawn push attacks a bishop and a pawn?',
    ],
    hint: ['c3 的兵在支援哪一个中心格？', 'Which central square does the c3 pawn support?'],
    options: [
      {
        line: 'd4 exd4 cxd4',
        why: [
          '中心兵同时碰到 c5 象和 e5 兵。即使黑方交换，c 兵仍能吃回，继续赶象。',
          'The pawn hits the bishop on c5 and pawn on e5. After the exchange the c-pawn recaptures with tempo.',
        ],
      },
    ],
  },
  {
    id: 'co-bishop',
    source: italian,
    title: ['换边思考 · 先看上一手', 'Change sides · The last move'],
    setup: quiet + ' d4',
    question: [
      '白兵刚到 d4。你想出象牵制 f3 马，先看看哪枚黑子正受到攻击。',
      'White just played d4. Before pinning the f3 knight, save the attacked bishop or resolve the central tension.',
    ],
    hint: [
      '沿 c5 到 a7 的斜线退，或先消除攻击它的兵。',
      'Retreat along the c5–a7 diagonal or remove the attacking pawn.',
    ],
    options: [
      {
        line: 'Ba7',
        why: [
          'a6 早先腾出了 a7。象退到这里仍能从远处瞄准 d4。',
          'The earlier a6 made room on a7. The bishop still bears down on d4.',
        ],
      },
      {
        line: 'Bb6',
        why: [
          '退一格就能保象，保留对中心的压力。',
          'One step preserves the bishop and pressure on the center.',
        ],
      },
      {
        line: 'exd4 cxd4 Ba7',
        why: [
          '先换中心兵，等白方吃回再退象。记得重新检查 d4 上的新威胁。',
          'Trade central pawns first. The new pawn on d4 attacks the bishop again, so retreat next.',
        ],
      },
      {
        line: 'Bg4 dxc5',
        caution: true,
        why: [
          '牵制 f3 马没有挡住 d4 兵。白兵吃掉了另一只象。',
          'Pinning the knight does nothing to the d-pawn. White takes the other bishop.',
        ],
      },
    ],
  },
  {
    id: 'co-block',
    source: knights,
    title: ['双马防御 · 切断火力', 'Two Knights · Block the diagonal'],
    setup: two,
    question: [
      '白马和白象都对准 f7。用一步中心兵截断白象，又反击它。',
      'Both knight and bishop target f7. Block the bishop with a central pawn and attack it at the same time.',
    ],
    hint: ['从 c4 到 f7 的第一格在哪里？', 'Which square comes first on the diagonal from c4 to f7?'],
    options: [
      {
        line: 'd5 exd5',
        why: [
          'd 兵截断象线，迫使白方先决定如何处理中心。白方吃回后，别急着用马吃兵。',
          'The d-pawn blocks the diagonal and asks White to resolve the center. After the capture, consider more than a recapture.',
        ],
      },
    ],
  },
  {
    id: 'co-divert',
    source: knights,
    title: ['双马防御 · 追象还是吃兵', 'Two Knights · Chase or recapture?'],
    setup: fork,
    question: [
      '白兵吃到了 d5。能否用另一匹马从侧面攻击 c4 象，拆开它与 g5 马的配合？',
      'White just took on d5. Chase the c4 bishop from the flank to break up its partnership with the g5 knight.',
    ],
    hint: [
      '靠近边线的格子有时也能带先手。看看 c6 马。',
      'A rim square can gain time. Check the c6 knight.',
    ],
    options: [
      {
        line: 'Na5 Bb5+ c6',
        why: [
          '先追象，白方将军时再用 c 兵挡。黑方暂时少兵，换来出子时间。',
          'Chase the bishop, then block the check with the c-pawn. Black invests a pawn in activity.',
        ],
      },
      {
        line: 'Nxd5 Nxf7 Kxf7 Qf3+',
        caution: true,
        why: [
          '白马能叉后和车。王若亲自吃马，白后将军还瞄着 d5 马。看看黑王离开底线后的处境。',
          'The knight forks queen and rook. If the king takes, a queen check also attacks d5. Notice the exposed king.',
        ],
      },
    ],
  },
  {
    id: 'co-sacrifice',
    source: knights,
    title: ['炸肝攻击 · 引王出动', 'Fried Liver · Draw out the king'],
    setup: fork + ' Nxd5',
    question: [
      '黑马回吃后，哪一步能同时攻击黑后与车，把黑王引出来？',
      'After the recapture, fork the queen and rook to lure the king out.',
    ],
    hint: [
      'g5 马能攻击哪个只有王保护的兵？',
      'Which pawn can the g5 knight capture that only the king defends?',
    ],
    options: [
      {
        line: 'Nxf7 Kxf7 Qf3+',
        why: [
          '白方弃马争取将军和进攻时间。先看到后续的后将军再决定是否弃子，这里还没有将死。',
          'The sacrifice buys time for an attack. See the queen check before giving up material. This is still a fight.',
        ],
      },
    ],
  },
  {
    id: 'co-check',
    source: knights,
    title: ['炸肝攻击 · 追击与双攻', 'Fried Liver · Check with a second threat'],
    setup: fork + ' Nxd5 Nxf7 Kxf7',
    question: [
      '黑王已经出门。用后将军，同时再攻一次 d5 马。',
      'The king is exposed. Check with the queen and hit the d5 knight again.',
    ],
    hint: ['沿 f 线将军，后还要斜望 d5。', 'Check up the f-file while looking diagonally toward d5.'],
    options: [
      {
        line: 'Qf3+ Ke6 Nc3',
        why: [
          '后在 f3 兼顾两条线。黑王上前护马，白方继续出马增加 d5 的压力。',
          'The queen uses a file and a diagonal. When the king steps up to protect d5, another knight joins the attack.',
        ],
      },
    ],
  },
  {
    id: 'co-greco',
    source: italian,
    title: ['格列柯陷阱 · 拒绝贪车', 'Greco · Decline the rook'],
    setup: start + ' Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3',
    question: [
      '黑象能吃角落的车，可白后与象已经盯住 f7。用哪一步兵挡住白象，争取兑子？',
      'The corner rook is tempting, but the queen and bishop aim at f7. Block the bishop and seek a trade.',
    ],
    hint: [
      '同时攻击 c4 象，并做好白后吃掉 c3 象的准备。',
      'Attack c4 and prepare for the queen to capture on c3.',
    ],
    options: [
      {
        line: 'd5 Qxc3 dxc4',
        why: [
          'd 兵挡住 c4 象。白后吃象后，黑兵也能吃象，王留在安全处。',
          'The d-pawn blocks the bishop. If White takes your bishop you take theirs, keeping your king sheltered.',
        ],
      },
      {
        line: 'Bxa1 Bxf7+ Kf8 Bg5',
        caution: true,
        why: [
          '拿到车却失去易位机会。白方带先手出象攻击黑后，王翼还在承压。',
          'You get a rook but lose castling rights. White develops with an attack on the queen while the king remains exposed.',
        ],
      },
    ],
  },
]
const practice = (slug: string): Reference => ({
  name: ['Lichess · 基础残局', 'Lichess Practice'],
  url: 'https://lichess.org/practice/' + slug,
})
const pieces = practice('checkmates/practicestnampiececheckmatesi/BJy6fEDf')
const rooks = practice('rook-endgames/practicestnambasicrookendgames/pqUSUw8Y')

// Starting diagrams from Lichess Practice. Goals cross-checked against Syzygy.
// Demonstrations illustrate a plan. Opponents are free to deviate in live play.
export const endings: Ending[] = [
  {
    id: 'ce-ladder',
    source: pieces,
    title: ['双车阶梯杀', 'Two rooks · The ladder'],
    fen: '8/8/3k4/8/8/4K3/8/R6R w - - 0 1',
    goal: 'win',
    plan: [
      '一辆车切断退路，另一辆将军。轮流推进，把王赶到底线。',
      'Cut off the king with one rook and check with the other. Alternate their jobs to reach the edge.',
    ],
    trap: [
      '王靠近车时先横移到安全的一端，别把车送到王嘴边。',
      'When the king approaches a rook, slide it to the safe end of its rank.',
    ],
    demo: 'Ra5 Kc6 Rh6+ Kb7 Rg5 Kb8 Rg7 Kc8 Rh8#',
    notes: {
      1: [
        '第五横线已封住。下一辆车去第六横线。',
        'Rank five is sealed. The other rook can take rank six.',
      ],
      5: [
        '黑王靠近 a 线，先把车搬到远端。',
        'The king is near the a-file. Relocate the rook to safety.',
      ],
      9: [
        '一车封第七横线，一车沿底线将死。',
        'One rook seals rank seven. The other mates on the back rank.',
      ],
    },
  },
  {
    id: 'ce-queen',
    source: pieces,
    title: ['单后杀王 · 留一个气口', 'Queen mate · Leave a flight square'],
    fen: '8/8/3k4/8/8/4K3/8/4Q3 w - - 0 1',
    goal: 'win',
    plan: [
      '先用后缩小黑王的活动范围，再把自己的王带到前线护后。',
      'Shrink the box with the queen. Bring your king up to protect the final check.',
    ],
    trap: [
      '黑王到角落后，每次不将军都要确认它还有合法走法。',
      'Once the king is cornered, check for a legal reply before every quiet move.',
    ],
    demo: 'Qa5 Ke6 Ke4 Kd7 Kd5 Ke7 Qb6 Kf7 Ke5 Kg7 Qf6+ Kh7 Qg5 Kh8 Kf6 Kh7 Qg7#',
    notes: {
      1: ['后先封住第五横线，不需要步步将军。', 'The queen fences off the fifth rank without checking.'],
      13: [
        '后守住 g 线，把王限制在 h 线。',
        'The queen seals the g-file. Black is confined to the h-file.',
      ],
      15: ['白王赶到，特意给黑王留下 h7。', 'The king arrives, leaving h7 available on purpose.'],
      17: ['后有王保护，黑王不能吃后。', 'The white king protects the queen.'],
    },
  },
  {
    id: 'ce-rook',
    source: pieces,
    title: ['单车杀王 · 等一步', 'Rook mate · A waiting move'],
    fen: '8/8/3k4/8/8/4K3/8/4R3 w - - 0 1',
    goal: 'win',
    plan: [
      '王在前面抢格子，车在侧面切线。两王相对时，侧面将军能把对方逼退。',
      'Use your king to take squares. When the kings face each other, check from the side to drive the opponent back.',
    ],
    trap: [
      '别只顾追着将。王还没靠近时，车很难独自缩小包围圈。',
      'Avoid chasing with checks while your king lags behind.',
    ],
    demo: 'Kd4 Kc6 Re6+ Kd7 Kd5 Kc7 Rh6 Kd7 Rh7+ Ke8 Ke6 Kd8 Rg7 Kc8 Kd6 Kb8 Kc6 Ka8 Kb6 Kb8 Rg8#',
    notes: {
      1: ['王先占 d4，切掉对面的三个格子。', 'The king steps up, controlling c5, d5 and e5.'],
      7: ['横移等一步，继续封住第六横线。', 'Wait along the sixth rank without giving it up.'],
      9: [
        '两王正对。侧将把黑王送到底线。',
        'The kings face each other. A side check forces Black back.',
      ],
      21: [
        '王控制逃跑格，车负责最后一将。',
        'Your king covers the exits. Your rook gives the final check.',
      ],
    },
  },
  {
    id: 'ce-keys',
    source: practice('pawn-endgames/practicestnamkeysquares/xebrDvFe'),
    title: ['王兵残局 · 抢占关键格', 'King and pawn · Key squares'],
    fen: '3k4/8/8/1KP5/8/8/8/8 w - - 0 1',
    goal: 'win',
    plan: [
      '先送王去第六横线，控制兵的前方。升变后还要完成杀王。',
      'Get your king to rank six before pushing. After promotion finish the mate.',
    ],
    trap: [
      '立刻 c6 会把胜势走成和势。给王留出领路的位置。',
      'An immediate c6 gives up the win. Leave room for the king to lead.',
    ],
    demo: 'Kc6 Kc8 Kd6 Kd8 c6 Kc8 c7 Kb7 Kd7 Ka7 c8=Q',
    notes: {
      1: ['先站到兵前，迫使黑王选择防守方向。', 'Stand ahead of the pawn. Black must choose a side.'],
      5: ['王能护送它到 c7 了，现在才推。', 'The king can escort the pawn to c7. Now push.'],
      9: ['王控制升变格，黑王无法阻拦。', 'The white king covers the promotion square.'],
      11: ['从这里接手，练习刚学的单后杀王。', 'Take over and finish with the queen technique.'],
    },
  },
  {
    id: 'ce-opposition',
    source: practice('pawn-endgames/practicestnamopposition/A4ujYOer'),
    title: ['单王守和 · 对王', 'Hold with the opposition'],
    fen: '8/8/8/4p3/4k3/8/8/4K3 w - - 0 1',
    goal: 'hold',
    plan: [
      '只剩白王也能守和。留在兵的正前方，黑王往哪边绕，你就跟到哪边。',
      'Keep your lone king in front of the pawn. Mirror the attacking king when it tries to outflank you.',
    ],
    trap: [
      '第一步只有走到 e2 能守和。提前偏向一侧会让黑王抢到关键格。',
      'Only Ke2 holds here. Stepping aside too soon lets the king through.',
    ],
    demo: 'Ke2 Kd4 Kd2 e4 Ke2 e3 Ke1 Kd3 Kd1 e2+ Ke1 Ke3',
    notes: {
      1: ['两王之间隔一格，轮到黑方让路。', 'One square separates the kings. Black must move first.'],
      5: ['黑兵一进，马上回到它前面。', 'As soon as the pawn moves, get in front again.'],
      9: [
        '对住黑王，让黑兵将军进入第二横线。',
        'Face the king so the pawn arrives on rank two with check.',
      ],
      12: [
        '白王没有合法着法，也没有被将军。逼和正是守方要的结果。',
        'No legal move and no check. Stalemate saves the game.',
      ],
    },
  },
  {
    id: 'ce-bridge',
    source: rooks,
    title: ['卢塞纳局面 · 架桥', 'Lucena · Build a bridge'],
    fen: '6K1/4k1P1/8/8/8/7r/8/5R2 w - - 0 1',
    goal: 'win',
    plan: [
      '白王挡住了自己的兵。先把黑王赶远，再把车摆到第四横线，准备替王挡将。',
      'Your king blocks promotion. Drive their king away and bring your rook to rank four to shelter your king.',
    ],
    trap: [
      '走出升变格之前，先想好怎样摆脱黑车连续的侧后方将军。',
      'Plan how to escape the checks before stepping off the promotion square.',
    ],
    demo: 'Re1+ Kd7 Re4 Kd6 Kf7 Rf3+ Kg6 Rg3+ Kf6 Rf3+ Kg5 Rg3+ Rg4',
    notes: {
      1: ['赶开黑王，让它无法靠近升变格。', 'Cut the enemy king off from the promotion square.'],
      3: ['车先上第四横线，给王准备掩体。', 'Set the bridge on rank four before leaving g8.'],
      11: ['王走近己车，仍能保护挡将点。', 'Approach the rook and guard the blocking square.'],
      13: [
        '车挡住将军。黑车若交换，白王吃回，兵就能升变。',
        'Interpose. If the rooks trade, recapture with your king and promote.',
      ],
    },
  },
  {
    id: 'ce-philidor',
    source: rooks,
    title: ['菲利多局面 · 横守转背将', 'Philidor · Defend the sixth rank'],
    fen: '1r2k3/R7/8/4PK2/8/8/8/8 b - - 0 1',
    goal: 'hold',
    plan: [
      '执黑守和。王守住升变格，车横守第六横线，等白兵推进再转到底线从背后将军。',
      'As Black, guard promotion with the king. Keep the rook on rank six until the pawn advances, then check from behind.',
    ],
    trap: [
      '白兵还在第五横线时，白王可能躲到兵后避将。留意切换时机。',
      'While the pawn stays on rank five, the attacking king may shelter behind it. Time your switch.',
    ],
    demo: 'Rb6 e6 Rb1 Kf6 Rf1+ Kg6 Rg1+ Kf6 Rf1+',
    notes: {
      1: ['横守，挡住白王前进的路线。', 'Cut off the white king along rank six.'],
      3: ['兵已经推进，车转身准备远距离将军。', 'The pawn has advanced. Switch to long-range checks.'],
      9: [
        '白王难以躲将。实际对弈要继续守到和棋成立。',
        'The king lacks shelter. In a game keep defending until the draw is recorded.',
      ],
    },
  },
]
