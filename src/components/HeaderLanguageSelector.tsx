import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguageStore, languages, type Language } from "@/lib/translations";
import { useUi } from "@/lib/uiCopy";
import { LanguageFlag } from "@/components/LanguageFlag";

export const HeaderLanguageSelector = () => {
  const { language, setLanguage } = useLanguageStore();
  const ui = useUi();
  const currentLanguage = languages.find((lang) => lang.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-10 gap-1.5 rounded-full px-2.5" aria-label={ui.language}>
          <LanguageFlag code={currentLanguage?.code ?? "de"} />
          <span className="text-xs font-semibold tracking-wide">{currentLanguage?.code === "pt" ? "BR" : currentLanguage?.code.toUpperCase()}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[180px]">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code as Language)}
            className={language === lang.code ? "gap-2 bg-secondary" : "gap-2"}
          >
            <LanguageFlag code={lang.code} />
            <span>{lang.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
