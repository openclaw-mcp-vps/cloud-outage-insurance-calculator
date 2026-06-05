"use client";
import { useState } from "react";

export default function Page() {
  const [revenue, setRevenue] = useState("");
  const [hours, setHours] = useState("");
  const [result, setResult] = useState<number | null>(null);

  function calculate() {
    const rev = parseFloat(revenue);
    const hrs = parseFloat(hours);
    if (!isNaN(rev) && !isNaN(hrs) && rev > 0 && hrs > 0) {
      const hourlyRevenue = rev / (365 * 24);
      const cost = hourlyRevenue * hrs * 1.4;
      setResult(Math.round(cost));
    }
  }

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-16">
        <span className="inline-block bg-[#161b22] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#30363d]">Cloud Insurance</span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">Calculate &amp; Insure Your Cloud Downtime Risk</h1>
        <p className="text-[#8b949e] text-lg mb-8">Find out how much a cloud outage costs your business — then get covered in minutes.</p>

        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 text-left">
          <h2 className="text-white font-semibold text-lg mb-4">Downtime Cost Estimator</h2>
          <div className="flex flex-col gap-4 mb-4">
            <div>
              <label className="block text-sm text-[#8b949e] mb-1">Annual Revenue (USD)</label>
              <input
                type="number"
                placeholder="e.g. 1000000"
                value={revenue}
                onChange={e => setRevenue(e.target.value)}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-2 text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff]"
              />
            </div>
            <div>
              <label className="block text-sm text-[#8b949e] mb-1">Expected Outage Duration (hours/year)</label>
              <input
                type="number"
                placeholder="e.g. 4"
                value={hours}
                onChange={e => setHours(e.target.value)}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-2 text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff]"
              />
            </div>
          </div>
          <button
            onClick={calculate}
            className="w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-2 rounded-lg transition-colors"
          >
            Calculate Risk
          </button>
          {result !== null && (
            <div className="mt-4 p-4 bg-[#0d1117] border border-[#58a6ff] rounded-lg text-center">
              <p className="text-[#8b949e] text-sm">Estimated Annual Outage Cost</p>
              <p className="text-3xl font-bold text-[#58a6ff]">${result.toLocaleString()}</p>
              <p className="text-xs text-[#8b949e] mt-1">Includes lost revenue + recovery overhead</p>
            </div>
          )}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Get Covered Today</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-6 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm mb-1">Pro Plan</p>
          <p className="text-4xl font-bold text-white mb-1">$49<span className="text-lg font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Full outage insurance + calculator access</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-6">
            <li>✓ Real-time downtime cost calculator</li>
            <li>✓ Matched insurance quotes from top providers</li>
            <li>✓ Instant policy activation</li>
            <li>✓ 24/7 claims support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Start Coverage
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">How is my outage cost calculated?</h3>
            <p className="text-[#8b949e] text-sm">We divide your annual revenue by total hours in a year to get hourly revenue, then multiply by expected downtime hours and a 1.4x overhead factor covering recovery costs, lost customers, and SLA penalties.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">What does the insurance actually cover?</h3>
            <p className="text-[#8b949e] text-sm">Policies cover revenue loss, emergency engineering costs, customer refunds, and reputational damage expenses caused by cloud provider outages from AWS, GCP, Azure, and other major platforms.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">How quickly can I get a policy?</h3>
            <p className="text-[#8b949e] text-sm">Most businesses receive matched quotes within minutes and can activate a policy the same day. Coverage typically begins within 24 hours of policy confirmation.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
