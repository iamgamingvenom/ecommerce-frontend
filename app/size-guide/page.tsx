export default function SizeGuidePage() {
  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">SIZE GUIDE</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Fit guidelines for clothing and footwear</p>
      </header>

      <section className="space-y-6 text-sm text-ink leading-relaxed">
        <p>
          To ensure the perfect fit, please refer to our measurement tables below. All measurements are shown in inches unless noted otherwise.
        </p>

        {/* Clothing Size Table */}
        <div className="space-y-3">
          <h2 className="font-display text-xl uppercase tracking-wide">1. Clothing (Unisex / Standard)</h2>
          <div className="border border-line rounded overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse bg-paper">
              <thead>
                <tr className="bg-stone/30 border-b border-line text-xs font-semibold uppercase tracking-wider">
                  <th className="p-4">Size</th>
                  <th className="p-4">Chest (in)</th>
                  <th className="p-4">Waist (in)</th>
                  <th className="p-4">Hips (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs sm:text-sm">
                <tr>
                  <td className="p-4 font-semibold">XS</td>
                  <td className="p-4 text-muted">32 – 34</td>
                  <td className="p-4 text-muted">26 – 28</td>
                  <td className="p-4 text-muted">32 – 34</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">S</td>
                  <td className="p-4 text-muted">35 – 37</td>
                  <td className="p-4 text-muted">29 – 31</td>
                  <td className="p-4 text-muted">35 – 37</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">M</td>
                  <td className="p-4 text-muted">38 – 40</td>
                  <td className="p-4 text-muted">32 – 34</td>
                  <td className="p-4 text-muted">38 – 40</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">L</td>
                  <td className="p-4 text-muted">41 – 43</td>
                  <td className="p-4 text-muted">35 – 37</td>
                  <td className="p-4 text-muted">41 – 43</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">XL</td>
                  <td className="p-4 text-muted">44 – 46</td>
                  <td className="p-4 text-muted">38 – 40</td>
                  <td className="p-4 text-muted">44 – 46</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">XXL</td>
                  <td className="p-4 text-muted">47 – 49</td>
                  <td className="p-4 text-muted">41 – 43</td>
                  <td className="p-4 text-muted">47 – 49</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footwear Size Table */}
        <div className="space-y-3 pt-6">
          <h2 className="font-display text-xl uppercase tracking-wide">2. Footwear (Shoe Sizes)</h2>
          <div className="border border-line rounded overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse bg-paper">
              <thead>
                <tr className="bg-stone/30 border-b border-line text-xs font-semibold uppercase tracking-wider">
                  <th className="p-4">EU Size</th>
                  <th className="p-4">US (Men)</th>
                  <th className="p-4">US (Women)</th>
                  <th className="p-4">Length (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs sm:text-sm">
                <tr>
                  <td className="p-4 font-semibold">38</td>
                  <td className="p-4 text-muted">5.5</td>
                  <td className="p-4 text-muted">7</td>
                  <td className="p-4 text-muted">24.0</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">39</td>
                  <td className="p-4 text-muted">6.5</td>
                  <td className="p-4 text-muted">8</td>
                  <td className="p-4 text-muted">24.5</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">40</td>
                  <td className="p-4 text-muted">7</td>
                  <td className="p-4 text-muted">8.5</td>
                  <td className="p-4 text-muted">25.0</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">41</td>
                  <td className="p-4 text-muted">8</td>
                  <td className="p-4 text-muted">9.5</td>
                  <td className="p-4 text-muted">26.0</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">42</td>
                  <td className="p-4 text-muted">9</td>
                  <td className="p-4 text-muted">10.5</td>
                  <td className="p-4 text-muted">27.0</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">43</td>
                  <td className="p-4 text-muted">10</td>
                  <td className="p-4 text-muted">11.5</td>
                  <td className="p-4 text-muted">28.0</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">44</td>
                  <td className="p-4 text-muted">11</td>
                  <td className="p-4 text-muted">12.5</td>
                  <td className="p-4 text-muted">29.0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Measuring Instructions */}
        <div className="space-y-3 pt-6">
          <h2 className="font-display text-xl uppercase tracking-wide">How to Measure</h2>
          <div className="space-y-4 text-muted">
            <div>
              <p className="font-semibold text-ink text-sm">Chest</p>
              <p className="text-xs">Measure around the fullest part of your chest, keeping the tape horizontal.</p>
            </div>
            <div>
              <p className="font-semibold text-ink text-sm">Waist</p>
              <p className="text-xs">Measure around your natural waistline, which is the narrowest part of your waist.</p>
            </div>
            <div>
              <p className="font-semibold text-ink text-sm">Hips</p>
              <p className="text-xs">Measure around the fullest part of your hips, keeping your feet together.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
