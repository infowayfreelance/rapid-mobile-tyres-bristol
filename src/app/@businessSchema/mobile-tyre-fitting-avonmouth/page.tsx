import { BUSINESS_ID, localBusinessSchema } from "@/lib/businessSchema";

const avonmouthBusinessSchema = {
  ...localBusinessSchema,
  "@id": BUSINESS_ID,
};

export default function AvonmouthBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(avonmouthBusinessSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
