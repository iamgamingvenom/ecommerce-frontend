import { api } from "@/lib/api";

export default async function ReturnsPage() {
  const settings = await api.getSettings().catch(() => ({} as Record<string, string>));
  const returnsText = settings.returns_text;

  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">RETURNS & REFUNDS</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Customer-friendly returns guidelines</p>
      </header>

      <section className="space-y-6 text-sm text-ink leading-relaxed">
        {returnsText ? (
          <div className="whitespace-pre-line text-muted leading-relaxed">
            {returnsText}
          </div>
        ) : (
          <>
            <p className="text-base font-medium">
              We want you to be completely satisfied with your purchase. If a garment doesn't fit quite right or meet your expectations, we support a simple return process.
            </p>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">Return Eligibility</h2>
              <ul className="list-disc pl-5 text-muted space-y-1">
                <li>Items must be returned within 30 days of the delivery date.</li>
                <li>Garments must be unworn, unwashed, and returned with original tags still attached.</li>
                <li>Due to hygiene reasons, items such as underwear, socks, and earrings cannot be returned.</li>
                <li>Clearance and final sale items are not eligible for returns or store credit.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">How to Initiate a Return</h2>
              <p className="text-muted">
                To start your return, please email us at <a href="mailto:returns@coolclick.com" className="underline hover:text-ink">returns@coolclick.com</a> with your Order ID and the name of the item(s) you wish to return. We will reply within 24 hours with a return authorization and return shipping address instructions.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">Refund Timelines</h2>
              <p className="text-muted">
                Once we receive and inspect your returned package, we will process your refund back to your original payment method (Mobile Money or credit/debit card). 
              </p>
              <p className="text-muted">
                Please allow 3-5 business days for bank/network processing to see the funds reflected in your account.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
