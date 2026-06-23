export default function ShippingPage() {
  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">SHIPPING POLICY</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Delivery and fulfillment details</p>
      </header>

      <section className="space-y-6 text-sm text-ink leading-relaxed">
        <p>
          At Cool Click, we aim to dispatch orders as quickly as possible. Below is everything you need to know about our shipping rates, methods, and delivery estimates.
        </p>

        {/* Shipping Rates Table */}
        <div className="border border-line rounded overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse bg-paper">
            <thead>
              <tr className="bg-stone/30 border-b border-line text-xs font-semibold uppercase tracking-wider">
                <th className="p-4">Destination</th>
                <th className="p-4">Estimated Delivery Time</th>
                <th className="p-4 text-right">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-xs sm:text-sm">
              <tr>
                <td className="p-4 font-medium">Accra & Tema</td>
                <td className="p-4 text-muted">1 – 2 Business Days</td>
                <td className="p-4 text-right font-medium">GH₵ 30.00</td>
              </tr>
              <tr>
                <td className="p-4 font-medium">Rest of Ghana (Kumasi, Takoradi, etc.)</td>
                <td className="p-4 text-muted">3 – 5 Business Days</td>
                <td className="p-4 text-right font-medium">GH₵ 50.00</td>
              </tr>
              <tr>
                <td className="p-4 font-medium">West Africa Regional</td>
                <td className="p-4 text-muted">5 – 8 Business Days</td>
                <td className="p-4 text-right font-medium">GH₵ 150.00</td>
              </tr>
              <tr>
                <td className="p-4 font-medium">International Shipping</td>
                <td className="p-4 text-muted">7 – 12 Business Days</td>
                <td className="p-4 text-right font-medium">GH₵ 300.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-xl uppercase tracking-wide">Order Processing</h2>
          <p className="text-muted">
            All orders are processed within 24 hours of checkout (excluding Sundays and national holidays). You will receive an email and/or SMS notification containing delivery tracking details once your order has been handed to our local courier partner.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-xl uppercase tracking-wide">Customs, Duties & Taxes</h2>
          <p className="text-muted">
            For international shipments, Cool Click is not responsible for any customs, duties, or clearance taxes applied to your package by your local government. All fees imposed during or after shipping are the customer’s responsibility.
          </p>
        </div>
      </section>
    </div>
  );
}
