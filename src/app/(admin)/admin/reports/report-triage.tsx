'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const STATUSES = ['new', 'triaged', 'fixed', 'dismissed'] as const

export default function ReportTriage({ id, initialStatus, initialNote }: { id: string; initialStatus: string; initialNote: string }) {
  const [status, setStatus] = useState(initialStatus)
  const [note, setNote] = useState(initialNote)
  const [savedNote, setSavedNote] = useState(initialNote)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function save(patch: { status?: string; adminNote?: string }) {
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/admin/reports/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setError(data?.error || 'Save failed')
        return
      }
      setStatus(data.report.status)
      setSavedNote(data.report.adminNote ?? '')
    } catch {
      setError('Save failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-2">
      <select
        aria-label="Report status"
        data-testid="admin-report-status"
        value={status}
        disabled={saving}
        onChange={(e) => save({ status: e.target.value })}
        className="h-8 w-full rounded-md border border-input bg-background px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <Textarea
        aria-label="Admin note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        maxLength={5000}
        placeholder="Internal note (source checked, fix made…)"
        className="text-xs focus-visible:ring-2"
      />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" disabled={saving || note === savedNote} onClick={() => save({ adminNote: note })}>
          {saving ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> : 'Save note'}
        </Button>
        {error && <span role="alert" className="text-xs text-destructive">{error}</span>}
      </div>
    </div>
  )
}
