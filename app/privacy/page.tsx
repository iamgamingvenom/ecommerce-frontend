import { api } from "@/lib/api";

export default async function PrivacyPage() {
  const settings = await api.getSettings().catch(() => ({} as Record<string, string>));
  const privacyText = settings.privacy_text;

  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">PRIVACY POLICY</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Last Updated: June 2026</p>
      </header>

      <section className="space-y-6 text-sm text-ink leading-relaxed">
        {privacyText ? (
          <div className="whitespace-pre-line text-muted leading-relaxed">
            {privacyText}
          </div>
        ) : (
          <>
            <p>
              At Cool Click, we value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and share your personal information when you visit or make a purchase from our store.
            </p>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">1. Information We Collect</h2>
              <p className="text-muted">
                When you purchase something from our store, as part of the buying and selling process, we collect the personal information you give us such as your name, delivery address, phone number, and email address. 
              </p>
              <p className="text-muted">
                When you browse our store, we also automatically receive your computer’s internet protocol (IP) address to provide us with information that helps us learn about your browser and operating system.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">2. How We Use Your Information</h2>
              <p className="text-muted">
                We use the personal information we collect to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this information to:
              </p>
              <ul className="list-disc pl-5 text-muted space-y-1">
                <li>Communicate with you regarding orders or updates.</li>
                <li>Screen our orders for potential risk or fraud.</li>
                <li>Provide you with marketing communications or updates if you have opted in.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">3. Sharing Your Information</h2>
              <p className="text-muted">
                We share your Personal Information with third parties to help us use your Personal Information, as described above. For example, we use Paystack to process payments and secure AWS S3 buckets to deliver asset resources.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">4. Data Retention</h2>
              <p className="text-muted">
                When you place an order through the Site, we will maintain your Order Information for our records unless and until you ask us to delete this information.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl uppercase tracking-wide">5. Changes</h2>
              <p className="text-muted">
                We may update this privacy policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
