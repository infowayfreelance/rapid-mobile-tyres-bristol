import { BUSINESS_ID, localBusinessSchema } from "@/lib/businessSchema";

const caldicotBusinessSchema = {
  ...localBusinessSchema,
  "@id": BUSINESS_ID,
};

export default function CaldicotBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(caldicotBusinessSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
