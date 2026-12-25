interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely renders Schema.org JSON-LD inside a Server or Client Component.
 * Escapes `<` to prevent script-tag breakout.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
