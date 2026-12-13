import { Chess, DEFAULT_POSITION } from 'chess.js'
import { chessPosition } from './chessPosition.ts'
import { tr } from './language.ts'

export type RecordLine = { fen?: string; moves: string[]; winner?: string }
export type Format = 'pgn' | 'txt' | 'uci' | 'fen'
export type GameInfo = { white: string; black: string; date: string; resigned: boolean; side: 'w' | 'b' }
export const maxChars = 32000
export const maxPlies = 500
export class ScoreError extends Error {
  readonly describe: () => string
  constructor(describe: () => string) {
    super(describe())
    this.describe = describe
  }
}
const badPosition = () =>
  new ScoreError(() =>
    tr(
      '无法还原局面，请检查 FEN、双方的王、易位权和先行方。',
      'Check the FEN, kings, castling rights and side to move.',
    ),
  )
const badGame = () =>
  new ScoreError(() =>
    tr(
      '棋谱无效，请一次导入一局，检查着法和起始局面。',
      'Check the starting position and moves. Import one game at a time.',
    ),
  )
const tooMany = () => new ScoreError(() => tr('最多可导入 500 手。', 'Import up to 500 moves.'))

function normalizeFen(text: string, side: 'w' | 'b') {
  const fields = text.trim().split(/\s+/)
  const defaults = ['', side, '-', '-', '0', '1']
  const fen = fields.concat(defaults.slice(fields.length)).join(' ')
  try {
    return chessPosition(fen).fen({ forceEnpassantSquare: true })
  } catch {
    throw badPosition()
  }
}

// Feed the PGN parser one main line, keeping its SetUp and FEN paired.
// A UCI position command and a bare diagram can also contain no moves.
export function readChess(raw: string, side: 'w' | 'b' = 'w'): RecordLine {
  if (raw.length > maxChars) throw new ScoreError(() => tr('棋谱过长', 'Game record is too long'))
  let text = raw.trim().replace(/\r\n?/g, '\n')
  const start = text.match(
    /^(?:position\s+)?(?:fen[\s:：]+)?((?:[prnbqk1-8]+\/){7}[prnbqk1-8]+(?:[ \t]+[wb](?=\s|$)(?:[ \t]+(?:[KQkq]+|-)(?:[ \t]+(?:-|[a-h][36])(?:[ \t]+\d+[ \t]+\d+(?=\s|$))?)?)?)?)(?=\s|$)/i,
  )
  let fen: string | undefined
  if (start) {
    fen = normalizeFen(start[1], side)
    text = text.slice(start[0].length).trim()
  } else if (/^position\s+startpos\b/i.test(text)) {
    text = text.replace(/^position\s+startpos\s*/i, '')
    if (!text) fen = DEFAULT_POSITION
  }
  const uci = /^moves\b/i.test(text)
  if (uci) text = text.replace(/^moves\b/i, '').trim()
  if (uci || /^[a-h][1-8][a-h][1-8][qrbn]?(?:\s|$)/.test(text)) {
    const line = text ? text.split(/\s+/) : []
    if (line.length > maxPlies) throw tooMany()
    if (!line.length && !fen) throw badGame()
    const game = new Chess(fen)
    const moves = line.map((move, i) => {
      try {
        if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move)) throw badGame()
        const m = game.move(move)
        if (m.lan !== move) throw badGame()
        return m.san
      } catch {
        throw new ScoreError(() => tr('请检查第 ' + (i + 1) + ' 手', 'Check move ' + (i + 1)))
      }
    })
    return { ...(fen ? { fen } : {}), moves }
  }
  const tags = [...text.matchAll(/^\s*\[FEN\s+"([^"]*)"\s*\]/gim)]
  if (tags.length > 1 || (tags.length && fen)) throw badGame()
  if (tags.length) fen = normalizeFen(tags[0][1], side)
  if (!fen && /^\s*\[SetUp\s+"1"\s*\]/im.test(text)) throw badPosition()
  if (!text && fen) return { fen, moves: [] }
  const game = new Chess()
  try {
    if (start) text = '[SetUp "1"]\n[FEN "' + fen + '"]\n\n' + text
    else if (tags.length) text = text.replace(tags[0][0], () => '\n[FEN "' + fen + '"]').trim()
    game.loadPgn(text)
    const headers = game.getHeaders()
    const f = Object.entries(headers).find(([key]) => key.toLowerCase() === 'fen')
    if (f && !fen) fen = normalizeFen(f[1] ?? '', side)
    const moves = game.history()
    if (moves.length > maxPlies) throw tooMany()
    if (!moves.length && !fen) throw badGame()
    const replay = new Chess(fen)
    for (const m of moves) {
      if (m === '--') throw badGame()
      replay.move(m, { strict: true })
    }
    if (replay.fen() !== game.fen()) throw badGame()
    const winner =
      headers.Result === '1-0'
        ? 'w'
        : headers.Result === '0-1'
          ? 'b'
          : headers.Result === '1/2-1/2'
            ? 'draw'
            : undefined
    return { ...(fen ? { fen } : {}), moves, ...(winner ? { winner } : {}) }
  } catch (e) {
    if (e instanceof ScoreError) throw e
    throw badGame()
  }
}

export function moveNumber(ply: number, blackFirst = false, fullmove = 1) {
  if (!ply && blackFirst) return fullmove + '... '
  const half = ply + Number(blackFirst)
  return half % 2 ? '' : fullmove + half / 2 + '. '
}
export function writeChess(record: RecordLine, format: Exclude<Format, 'fen'>, meta?: GameInfo) {
  const g = new Chess(record.fen)
  const lan = record.moves.map((m) => g.move(m, { strict: true }).lan)
  if (format === 'uci')
    return (
      'position ' +
      (record.fen ? 'fen ' + record.fen : 'startpos') +
      (lan.length ? ' moves ' + lan.join(' ') : '')
    )
  const winner =
    record.winner ||
    (meta?.resigned
      ? meta.side === 'w'
        ? 'b'
        : 'w'
      : g.isCheckmate()
        ? g.turn() === 'b'
          ? 'w'
          : 'b'
        : g.isDraw()
          ? 'draw'
          : '')
  const result = winner === 'w' ? '1-0' : winner === 'b' ? '0-1' : winner === 'draw' ? '1/2-1/2' : '*'
  if (format === 'txt') {
    const fields = record.fen?.split(' ')
    const moves = record.moves.map(
      (m, i) => moveNumber(i, fields?.[1] === 'b', Number(fields?.[5]) || 1) + m,
    )
    return (record.fen ? '[FEN "' + record.fen + '"]\n\n' : '') + [...moves, result].join(' ')
  }
  if (meta) {
    const clean = (s: string) => s.replace(/[\\"\r\n]/g, ' ')
    g.setHeader('White', clean(meta.white))
    g.setHeader('Black', clean(meta.black))
    g.setHeader('Date', meta.date)
  }
  g.setHeader('Event', 'Chess Sprout')
  g.setHeader('Result', result)
  if (record.fen) {
    g.setHeader('SetUp', '1')
    g.setHeader('FEN', record.fen)
  }
  return g.pgn().replace(/^(\d+)\. \.\.\. /m, '$1... ')
}
