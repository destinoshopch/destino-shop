import { LegalList, LegalPageLayout, LegalSection } from "@/components/LegalPageLayout";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Terms = () => {
  const { tp } = usePageTranslation();

  return (
    <LegalPageLayout title={tp("terms", "title")} lastUpdate={tp("terms", "lastUpdate")}>
      <LegalSection title={tp("terms", "s1Title")}>
        <p>{tp("terms", "s1Text")}</p>
      </LegalSection>
      <LegalSection title={tp("terms", "s2Title")}>
        <p>{tp("terms", "s2Intro")}</p>
        <LegalList items={[1, 2, 3, 4].map((i) => tp("terms", `s2L${i}`))} />
      </LegalSection>
      {[3, 4, 5, 6, 7, 8, 9, 10, 11].map((section) => (
        <LegalSection key={section} title={tp("terms", `s${section}Title`)}>
          <p>{tp("terms", `s${section}Text`)}</p>
          {section === 11 ? (
            <p>
              <a href="mailto:contato@destinoshop.ch" className="text-primary hover:underline">
                contato@destinoshop.ch
              </a>
              <br />
              <a
                href="https://wa.me/41766277177"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                +41 76 627 71 77
              </a>
            </p>
          ) : null}
        </LegalSection>
      ))}
    </LegalPageLayout>
  );
};

export default Terms;
