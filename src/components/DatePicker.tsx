"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"


type DatePickerProps = {
    onChange: (date: Date | undefined) => void
}

export function DatePicker({onChange}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  const handleSelect = (selectDate: Date | undefined) => {
    setDate(selectDate);
    setOpen(false);
    if (onChange) {
        onChange(selectDate)
    }
  }

  return (
    <div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-48 justify-between font-normal"
          >
            {date ? format(date, "d/M/yyyy", { locale: id }) : "Pilih tanggal"}
            <ChevronDownIcon  className="ml-2 h-4 w-4 opacity-50"/>
          </Button>
        </PopoverTrigger>
        <PopoverContent
         className="w-auto overflow-hidden p-0" 
         align="start">
          <Calendar
            mode="single"
            defaultMonth={date}
            selected={date}
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
