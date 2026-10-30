import { useLanguageStore, type Language } from "./translations";
import { pageTranslations } from "./pageTranslations";

export const usePageTranslation = () => {
  const { language } = useLanguageStore();

  const tp = (section: string, key: string): string => {
    return pageTranslations[language]?.[section]?.[key] || pageTranslations["pt"]?.[section]?.[key] || key;
  };

  return { tp, language };
};
