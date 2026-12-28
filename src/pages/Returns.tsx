import { LegalList, LegalPageLayout, LegalSection } from "@/components/LegalPageLayout";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Returns = () => {
  const { tp } = usePageTranslation();

  return (
    <LegalPageLayout title={tp("returns", "title")} lastUpdate={tp("returns", "lastUpdate")}>
      <LegalSection title={tp("returns", "s1Title")}>
        <p>{tp("returns", "s1Text")}</p>
      </LegalSection>
      <LegalSection title={tp("returns", "s2Title")}>
        <p>{tp("returns", "s2Intro")}</p>
        <LegalList items={[1, 2, 3].map((i) => tp("returns", `s2L${i}`))} />
        <p>{tp("returns", "s2NotAccepted")}</p>
        <LegalList items={[4, 5, 6, 7].map((i) => tp("returns", `s2L${i}`))} />
      </LegalSection>
      <LegalSection title={tp("returns", "s3Title")}>
        <LegalList ordered items={[1, 2, 3, 4, 5].map((i) => tp("returns", `s3L${i}`))} />
      </LegalSection>
      {[4, 5, 6, 7].map((section) => (
        <LegalSection key={section} title={tp("returns", `s${section}Title`)}>
          <p>{tp("returns", `s${section}Text`)}</p>
        </LegalSection>
      ))}
      <LegalSection title={tp("returns", "s8Title")}>
        <p>{tp("returns", "s8Text")}</p>
        <p>
          <a href="mailto:contato@destinoshop.ch" className="text-primary hover:underline">
            contato@destinoshop.ch
          </a>
          <br />
          <a href="https://wa.me/41766277177" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            +41 76 627 71 77
          </a>
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default Returns;
