'use client'

export function PrintButton({ label = 'Imprimir / Salvar PDF' }: { label?: string }) {
  return (
    <button type="button" className="button secondary small print-button" onClick={() => window.print()}>
      {label}
    </button>
  )
}
