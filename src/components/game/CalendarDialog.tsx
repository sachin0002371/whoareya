'use client'

import { useState } from 'react'
import { Calendar as CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Calendar } from '@/components/ui/calendar'
import { useGameStore } from '@/store/game-store'
import { format } from 'date-fns'

interface CalendarDialogProps {
  children?: React.ReactNode
}

export default function CalendarDialog({ children }: CalendarDialogProps) {
  const { selectedDate, setDate } = useGameStore()
  const [open, setOpen] = useState(false)
  const [date, setDateState] = useState<Date | undefined>(new Date(selectedDate))

  const handleSelect = (d: Date | undefined) => {
    if (!d) return
    setDateState(d)
    const dateStr = format(d, 'yyyy-MM-dd')
    setDate(dateStr)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children ? (
          children
        ) : (
          <Button
            variant="ghost"
            size="icon"
            className="text-white/50 hover:text-white hover:bg-white/10"
          >
            <CalendarIcon className="w-5 h-5" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="bg-[#1a1d27] border-white/10 text-white max-w-[340px]">
        <DialogHeader>
          <DialogTitle className="text-white">Pick a Date</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelect}
            disabled={[
              { before: new Date('2026-05-01') },
              { after: new Date() }
            ]}
            className="bg-transparent text-white"
            classNames={{
              day_selected: 'bg-green-600 text-white',
              day_today: 'text-green-400 font-bold',
              day_outside: 'text-white/20',
              day: 'text-white/70 hover:bg-white/10',
              day_disabled: 'text-white/10 opacity-50 pointer-events-none',
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
