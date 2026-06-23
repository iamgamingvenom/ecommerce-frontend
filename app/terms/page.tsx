import { api } from "@/lib/api";

export default async function TermsPage() {
  const settings = await api.getSettings().catch(() => ({} as Record<string, string>));
  const termsText = settings.terms_text;

  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">TERMS & CONDITIONS</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Last Updated: June 2026</p>
      </header>

      <section className="space-y-6 text-sm text-ink leading-relaxed">
        {termsText ? (
          <div className="whitespace-pre-line text-muted leading-relaxed">
            {termsText}
          </div>
        ) : (
          <>
            <p>
              This website is operated by Cool Click. Throughout the site, the terms “we”, “us” and “our” refer to Cool Click. By visiting our site and/ or purchasing something from us, you agree to be bound by the following terms and conditions.
            </p>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">1. Online Store Terms</h2>
              <p className="text-muted">
                By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose nor may you violate any laws in your jurisdiction (including but not limited to copyright laws).
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">2. Modifications to Prices and Services</h2>
              <p className="text-muted">
                Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">3. Products and Sales</h2>
              <p className="text-muted">
                Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">4. Accuracy of Billing & Account Details</h2>
              <p className="text-muted">
                We reserve the right to refuse any order you place with us. In the event that we make a change to or cancel an order, we may attempt to notify you by contacting the e-mail and/or billing address/phone number provided at the time the order was made.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">5. Governing Law</h2>
              <p className="text-muted">
                These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of Ghana.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
