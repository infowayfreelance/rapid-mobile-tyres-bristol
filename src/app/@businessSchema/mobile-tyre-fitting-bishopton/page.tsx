import { BUSINESS_ID, localBusinessSchema } from "@/lib/businessSchema";

const bishopstonBusinessSchema = {
  ...localBusinessSchema,
  "@id": BUSINESS_ID,
};

export default function BishopstonBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(bishopstonBusinessSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
