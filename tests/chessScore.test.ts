import test from 'node:test'
import assert from 'node:assert/strict'
import { Chess, DEFAULT_POSITION } from 'chess.js'
import { readChess, writeChess, ScoreError, moveNumber, type RecordLine } from '../src/chessScore.ts'
import { western } from '../src/scores.ts'
import { mates } from '../src/mates.ts'

const fen = '7k/8/8/8/8/8/4K3/6R1 b - - 0 17'
const line = { fen, moves: ['Kh7', 'Kf3'] }
function roundTrip(line: RecordLine) {
  for (const format of ['txt', 'pgn', 'uci'] as const) {
    const text = writeChess(line, format)
    const result = readChess(text)
    assert.equal(result.fen, line.fen, text)
    assert.deepEqual(result.moves, line.moves, text)
  }
}
test('standalone FEN, shortened board and black-first PGN preserve fullmove numbers', () => {
  assert.deepEqual(readChess(fen), { fen, moves: [] })
  assert.equal(readChess(fen.split(' ')[0], 'b').fen, fen.slice(0, -2) + '1')
  assert.equal(readChess(fen, 'w').fen, fen)
  assert.deepEqual(readChess('[SetUp "1"]\n[FEN "' + fen + '"]\n\n17... Kh7 18. Kf3 *'), line)
  assert.deepEqual(readChess('position fen ' + fen + ' moves h8h7 e2f3'), line)
  assert.equal(moveNumber(0, true, 17), '17... ')
  assert.equal(moveNumber(1, true, 17), '18. ')
  assert.equal(moveNumber(2, true, 17), '')
  roundTrip(line)
  roundTrip({ fen, moves: [] })
  const pgn = writeChess(line, 'pgn')
  assert.ok(pgn.includes('[SetUp "1"]') && pgn.includes('17... Kh7'))
})
test('SAN, annotated PGN and UCI resolve to one legal main line', () => {
  const record = { moves: ['e4', 'e5', 'Nf3', 'Nc6'] }
  for (const input of [
    '1. e4 e5 2. Nf3 Nc6',
    'e2e4 e7e5 g1f3 b8c6',
    'position startpos moves e2e4 e7e5 g1f3 b8c6',
    '[Event "Example"]\n\n1. e4 (1. d4 d5) e5 {note} 2. Nf3 Nc6 *',
  ])
    assert.deepEqual(readChess(input), record)
  roundTrip(record)
  for (const s of western) roundTrip({ moves: s.moves })
})
test('every mate lesson can be replayed and exported from its actual position', () => {
  for (const m of mates) {
    const lines =
      m.depth === 1
        ? [[m.s]]
        : Object.entries(m.answers).flatMap(([r, ends]) => ends.map((e) => [m.s, r, e]))
    for (const moves of lines) roundTrip({ fen: m.fen, moves })
  }
})
test('preserve en passant, castling and all promotion choices', () => {
  for (const [f, m] of [
    ['4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 30', 'e5d6'],
    ['4k3/8/8/8/8/8/8/R3K2R w KQ - 0 12', 'e1g1'],
  ]) {
    const r = readChess(f + ' moves ' + m)
    assert.equal(r.fen, f)
    roundTrip(r)
  }
  for (const promotion of 'qrbn')
    roundTrip(readChess('7k/P7/8/8/8/8/8/7K w - - 0 1 moves a7a8' + promotion))
  const g = new Chess(DEFAULT_POSITION)
  g.move('e4')
  const ep = g.fen({ forceEnpassantSquare: true })
  assert.equal(readChess(ep).fen, ep)
  roundTrip({ fen: ep, moves: ['e5'] })
})
test('result, names, and date survive PGN export without injecting header lines', () => {
  const m = {
    white: 'A "name"\n[Black',
    black: 'B',
    side: 'w' as const,
    resigned: true,
    date: '2026.12.14',
  }
  const pgn = writeChess({ moves: ['e4'] }, 'pgn', m)
  const game = new Chess()
  game.loadPgn(pgn)
  assert.equal(game.getHeaders().Black, 'B')
  assert.equal(game.getHeaders().Date, m.date)
  assert.equal(readChess(pgn).winner, 'b')
  const mate = readChess('1. f3 e5 2. g4 Qh4# 0-1')
  assert.deepEqual(readChess(writeChess(mate, 'pgn')), mate)
})
test('invalid records cannot save a partial main line', () => {
  for (const s of [
    '',
    '1. e5',
    '1. e4 * 1. d4 *',
    '[SetUp "1"]\n1. e4',
    'position startpos moves e2e4 e7e2',
    '8/8/8/8/8/8/8/8 w - - 0 1',
    '8/8/8/8/8/8/4K3/4k3 w - - 0 1',
    '4k3/8/8/8/8/8/8/4K3 w K - 0 1',
    '4k3/8/8/8/8/8/8/4K3 w - e6 0 1',
    '4k3/8/8/8/8/8/8/3KR3 w - - 0 1',
    '9/9/3k5/9/9/9/4R4/3A5/4K4/8r b - - 0 1',
    'x'.repeat(32001),
  ])
    assert.throws(() => readChess(s), ScoreError, s.slice(0, 50))
  const long = 'g1f3 g8f6 f3g1 f6g8 '.repeat(125)
  assert.equal(readChess(long).moves.length, 500)
  assert.throws(() => readChess(long + 'g1f3'), /500/)
})
