import { useState } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguageStore, languages, type Language } from "@/lib/translations";

export const FloatingLanguageSelector = () => {
  const { language, setLanguage } = useLanguageStore();
  const [open, setOpen] = useState(false);

  const currentLanguage = languages.find((lang) => lang.code === language);

  const handleLanguageChange = (code: Language) => {
    setLanguage(code);
    window.dispatchEvent(new CustomEvent("languageChange"));
    setOpen(false);
    window.location.reload();
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-full bg-background/95 backdrop-blur-sm border-border shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span className="text-2xl leading-none">{currentLanguage?.flag}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="start" 
          side="top"
          className="min-w-[140px] bg-background border shadow-lg z-50 mb-2"
        >
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code as Language)}
              className={`flex items-center justify-center cursor-pointer px-3 py-2 ${
                language === lang.code ? "bg-secondary" : ""
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
