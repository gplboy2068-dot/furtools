// Affiliate short-link map for /go/:slug redirects.
//
// Each key is the short slug used in review-page "Check price" links
// (e.g. /go/greenies-dental-treats). Values are the outbound retailer URLs.
//
// NOTE (15 Dec 2026): no affiliate program is joined yet, so these are plain
// Amazon search URLs with NO affiliate tag. When the Amazon Associates (or
// other program) tag is available, add it to these URLs here — every review
// page link updates at once, no content edits needed.
export const AFFILIATE_LINKS: Record<string, string> = {
  "greenies-dental-treats":
    "https://www.amazon.com/s?k=Greenies+Original+Dental+Dog+Treats",
  "whimzees-brushzees":
    "https://www.amazon.com/s?k=WHIMZEES+Brushzees+Dental+Dog+Treats",
  "cet-veggiedent-fr3sh":
    "https://www.amazon.com/s?k=C.E.T.+VEGGIEDENT+FR3SH+Chews+for+Dogs",
  "oravet-dental-chews":
    "https://www.amazon.com/s?k=OraVet+Dental+Hygiene+Chews+for+Dogs",
  "milk-bone-brushing-chews":
    "https://www.amazon.com/s?k=Milk-Bone+Brushing+Chews+Daily+Dental+Dog+Treats",
  "yummy-combs-dental-treats":
    "https://www.amazon.com/s?k=Yummy+Combs+Dental+Treats+for+Dogs",
};
