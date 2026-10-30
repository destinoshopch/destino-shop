export function useProductTranslation(title: string, description: string) {
  return {
    translatedTitle: title,
    translatedDescription: description,
    isTranslating: false,
  };
}
