import { LegalList, LegalPageLayout, LegalSection } from "@/components/LegalPageLayout";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Privacy = () => {
  const { tp } = usePageTranslation();

  return (
    <LegalPageLayout title={tp("privacy", "title")} lastUpdate={tp("privacy", "lastUpdate")}>
      <LegalSection title={tp("privacy", "s1Title")}>
        <p>{tp("privacy", "s1Text")}</p>
      </LegalSection>
      <LegalSection title={tp("privacy", "s2Title")}>
        <p>{tp("privacy", "s2Intro")}</p>
        <LegalList items={[1, 2, 3, 4, 5].map((i) => tp("privacy", `s2L${i}`))} />
      </LegalSection>
      <LegalSection title={tp("privacy", "s3Title")}>
        <p>{tp("privacy", "s3Text")}</p>
      </LegalSection>
      <LegalSection title={tp("privacy", "s4Title")}>
        <p>{tp("privacy", "s4Text")}</p>
      </LegalSection>
      <LegalSection title={tp("privacy", "s5Title")}>
        <p>{tp("privacy", "s5Intro")}</p>
        <LegalList items={[1, 2, 3, 4, 5].map((i) => tp("privacy", `s5L${i}`))} />
      </LegalSection>
      <LegalSection title={tp("privacy", "s6Title")}>
        <p>{tp("privacy", "s6Text")}</p>
      </LegalSection>
      <LegalSection title={tp("privacy", "s7Title")}>
        <p>{tp("privacy", "s7Text")}</p>
      </LegalSection>
      <LegalSection title={tp("privacy", "s8Title")}>
        <p>{tp("privacy", "s8Text")}</p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default Privacy;
