// Affiliate short-link map for /go/:slug redirects.
//
// Each key is the short slug used in review-page "Check price" links
// (e.g. /go/greenies-dental-treats). Values are the outbound retailer URLs.
//
// NOTE (15 Dec 2026): Amazon Associates joined (tag fur067-20). Amazon
// links in review content are DIRECT amazon.com/dp/<ASIN>?tag=fur067-20
// URLs in the page HTML — the tag must never sit behind this /go/
// redirect (Amazon Redirecting Link rule). This map stays only for
// future non-Amazon programs; the entries below are legacy plain Amazon
// search URLs kept so old /go/ bookmarks still resolve.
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
