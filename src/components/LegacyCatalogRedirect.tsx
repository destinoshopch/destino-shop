import { useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { LEGACY_GROUP_TO_SLUG, legacyTagToSlug } from "@/lib/catalog";

/** Redireciona URLs antigas (?group=, ?tags=) para /categoria/:slug. */
export function LegacyCatalogRedirect() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== "/produtos") return;

    const group = searchParams.get("group");
    if (group) {
      const slug = LEGACY_GROUP_TO_SLUG[group];
      if (slug) {
        navigate(`/categoria/${slug}`, { replace: true });
        return;
      }
    }

    const tagsParam = searchParams.get("tags");
    if (tagsParam) {
      const tags = tagsParam.split(",").map((tag) => tag.trim()).filter(Boolean);
      const first = tags[0];
      if (first) {
        const slug = legacyTagToSlug(first);
        if (slug) {
          navigate(`/categoria/${slug}`, { replace: true });
        }
      }
    }
  }, [location.pathname, navigate, searchParams]);

  return null;
}