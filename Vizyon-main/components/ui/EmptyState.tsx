"use client"

import { Button } from "@/components/ui/button"
import { SearchX, FolderOpen, RefreshCw } from "lucide-react"

interface EmptyStateProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({
  title = "No results found",
  description = "We couldn't find any matches for your current filters or search terms.",
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="w-full py-16 px-6 bg-white/60 backdrop-blur-md rounded-[32px] border border-slate-100/80 flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm">
        {icon || <SearchX size={28} className="text-slate-400" />}
      </div>
      <div>
        <h4 className="text-lg font-black text-[#001e40] tracking-tight">{title}</h4>
        <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">{description}</p>
      </div>
      {actionLabel && onAction && (
        <Button
          onClick={onAction}
          className="h-11 px-6 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold text-xs shadow-md gap-2 active:scale-95 transition-all mt-2"
        >
          <RefreshCw size={14} /> {actionLabel}
        </Button>
      )}
    </div>
  )
}
