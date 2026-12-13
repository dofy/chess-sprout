import { useMemo, useRef, useState } from 'react'
import { ChevronUp, Copy, Download, FileText, NotebookPen, Upload, Check } from 'lucide-react'
import { Picker } from './ui/SelectField'
import { ActionDialog } from './ui/Actions'
import { tr } from './language'
import {
  maxChars,
  readChess,
  ScoreError,
  writeChess,
  type RecordLine,
  type Format,
  type GameInfo,
} from './chessScore'
import { download } from './store'
import { useNotice } from './useNotice'
import './scoreControls.css'

export function ScoreExport({
  record,
  position,
  meta,
  className,
}: {
  record: RecordLine
  position: string
  meta?: GameInfo
  className?: string
}) {
  const [snapshot, setSnapshot] = useState<Parameters<typeof ExportOptions>[0]>()
  const label = tr('导出棋谱', 'Export game')
  return (
    <>
      <button className={className} onClick={() => setSnapshot({ record, position, meta })}>
        <Download />
        {label}
      </button>
      {snapshot && (
        <ActionDialog title={label} close={() => setSnapshot(undefined)}>
          <ExportOptions {...snapshot} />
        </ActionDialog>
      )}
    </>
  )
}
function ExportOptions({
  record,
  position,
  meta,
}: {
  record: RecordLine
  position: string
  meta?: GameInfo
}) {
  const [file, choose] = useState<Format>(record.moves.length ? 'pgn' : 'fen')
  const [copied, mark] = useState('')
  const [error, say] = useNotice()
  const box = useRef<HTMLTextAreaElement>(null)
  const body = useMemo(
    () => (file === 'fen' ? position : writeChess(record, file, meta)),
    [file, position, record, meta],
  )
  return (
    <div className="stack record-export">
      <div className="record-types">
        {(['pgn', 'fen', 'txt', 'uci'] as const).map((ext) => (
          <button
            key={ext}
            aria-pressed={file === ext}
            onClick={() => {
              choose(ext)
              say()
            }}
          >
            {ext.toUpperCase()}
          </button>
        ))}
      </div>
      <small>
        {file === 'fen'
          ? tr(
              '只导出棋盘当前局面，包括先行方、易位权和回合数。',
              'Current position with side to move, castling rights and move counters.',
            )
          : file === 'uci'
            ? tr(
                '导出起始局面和主线坐标着法，供棋力引擎读取。',
                'Starting position and main line in UCI coordinates for chess engines.',
              )
            : tr(
                '导出完整主线，残局会保留起始 FEN。',
                'Full main line with the starting FEN for custom positions.',
              )}
      </small>
      <textarea
        ref={box}
        readOnly
        aria-label={tr('导出预览', 'Export preview')}
        value={body}
        onFocus={(e) => e.target.select()}
      />
      {error && <small>{error}</small>}
      <div className="row">
        <button
          className="secondary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(body)
              mark(body)
              say()
            } catch {
              box.current?.select()
              say(() => tr('已选中棋谱，请手动复制。', 'Text selected. Copy it manually.'))
            }
          }}
        >
          {copied === body ? <Check /> : <Copy />}
          {copied === body ? tr('已复制', 'Copied') : tr('复制', 'Copy')}
        </button>
        <button
          className="primary"
          onClick={() => download('chess-sprout-' + Date.now() + '.' + file, body)}
        >
          <Download />
          {tr('下载', 'Download')}
        </button>
      </div>
    </div>
  )
}

export function ImportRecord({ save }: { save: (record: RecordLine) => void }) {
  const [open, show] = useState(false)
  const [body, write] = useState('')
  const [turn, side] = useState<'w' | 'b'>('w')
  const [error, say] = useNotice()
  const [busy, loading] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  function report(e: unknown) {
    say(
      e instanceof ScoreError
        ? e.describe
        : () => tr('无法读取，请检查棋谱格式。', 'Cannot read this game. Check the file format.'),
    )
  }
  async function upload(file: File) {
    loading(true)
    say()
    write('')
    try {
      if (file.size > 1048576)
        throw new ScoreError(() => tr('文件不能超过 1 MB。', 'Files must be 1 MB or smaller.'))
      const bytes = new Uint8Array(await file.arrayBuffer())
      let text: string
      try {
        text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
      } catch {
        text = new TextDecoder('gb18030', { fatal: true }).decode(bytes)
      }
      if (text.length > maxChars)
        throw new ScoreError(() => tr('棋谱超过 32,000 字符。', 'Limit the text to 32,000 characters.'))
      write(text)
    } catch (e) {
      report(e)
    } finally {
      loading(false)
    }
  }
  return (
    <>
      <div className="library-actions">
        <button className="secondary" aria-expanded={open} onClick={() => show(!open)}>
          {open ? <ChevronUp /> : <Upload />}
          {open
            ? tr('收起导入面板', 'Close import panel')
            : tr('导入棋谱或残局', 'Import game or position')}
        </button>
      </div>
      {open && (
        <div className="stack import record-import">
          <div className="row spread">
            <b className="row">
              <NotebookPen />
              {tr('粘贴文本或选择文件', 'Paste text or choose a file')}
            </b>
            <input
              ref={ref}
              type="file"
              hidden
              accept=".fen,.pgn,.txt,.uci"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) void upload(file)
                e.target.value = ''
              }}
            />
            <button className="link" disabled={busy} onClick={() => ref.current?.click()}>
              <Upload />
              {tr('选择文件', 'Choose file')}
            </button>
          </div>
          <textarea
            disabled={busy}
            aria-label={tr('棋谱内容', 'Game record')}
            spellCheck={false}
            placeholder={
              '1. e4 e5 2. Nf3 Nc6' + '\n\n' + tr('也可以粘贴残局 FEN', 'Or paste a position in FEN')
            }
            value={body}
            onChange={(e) => {
              write(e.target.value)
              say()
            }}
          />
          <small>
            {tr(
              '支持 PGN、代数记谱（SAN）、FEN 局面和 UCI 坐标着法。每次一局，只保留起始局面和主线，最多 500 手。',
              'Accepts PGN, algebraic notation (SAN), FEN positions and UCI moves. One game at a time. Only the starting position and up to 500 main-line moves are saved.',
            )}
          </small>
          <div className="record-options">
            <div>
              <b>{tr('局面未注明先行方时', 'If the starting side is missing')}</b>
              <Picker
                label={tr('默认先行方', 'Default starting side')}
                value={turn}
                onPick={(v) => side(v as 'w' | 'b')}
                options={[
                  { value: 'w', label: tr('白方先走', 'White to move') },
                  { value: 'b', label: tr('黑方先走', 'Black to move') },
                ]}
              />
            </div>
            <button
              className="primary"
              disabled={busy || !body.trim()}
              onClick={() => {
                try {
                  save(readChess(body, turn))
                } catch (e) {
                  report(e)
                }
              }}
            >
              <FileText />
              {tr('保存到我的棋谱', 'Add to my library')}
            </button>
          </div>
          {error && (
            <span role="alert" className="danger">
              {error}
            </span>
          )}
        </div>
      )}
    </>
  )
}
