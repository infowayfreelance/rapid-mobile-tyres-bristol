import { BUSINESS_ID, localBusinessSchema } from "@/lib/businessSchema";

const ukTrendsBusinessSchema = {
  ...localBusinessSchema,
  "@id": BUSINESS_ID,
};

export default function UkTrendsBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(ukTrendsBusinessSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
