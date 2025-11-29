"use client"

import * as React from "react"
import { Languages } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// This is a placeholder for a real i18n implementation.
// In a real app, you would use a library like 'next-intl' or 'react-i18next'
// and the onClick handlers would change the application's locale.
export function LanguageToggle() {
  const handleLanguageChange = (lang: 'en' | 'ar') => {
    alert(`Language switched to ${lang}. \nNOTE: This is a UI demonstration. Full i18n implementation required.`);
    // In a real implementation, you would likely do:
    // router.push(pathname, { locale: lang });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleLanguageChange("en")}>
          English
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange("ar")}>
          العربية
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
