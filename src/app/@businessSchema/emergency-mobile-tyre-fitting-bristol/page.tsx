import { BUSINESS_ID, localBusinessSchema } from "@/lib/businessSchema";

const emergencyTyreFittingBusinessSchema = {
  ...localBusinessSchema,
  "@id": BUSINESS_ID,
};

export default function EmergencyTyreFittingBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(emergencyTyreFittingBusinessSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
