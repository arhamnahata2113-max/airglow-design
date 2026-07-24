import { useMemo, useState } from "react";

export function EmiCalculator({ defaultPrice = 50000 }: { defaultPrice?: number }) {
  const [price, setPrice] = useState(defaultPrice);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(12);

  const emi = useMemo(() => {
    const r = rate / 12 / 100;
    if (r === 0) return price / months;
    return (price * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [price, months, rate]);

  const total = emi * months;
  const interest = total - price;

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-bold">EMI Calculator</h3>
      <p className="text-xs text-muted-foreground mt-1">No-cost EMI available on select cards.</p>
      <div className="mt-5 space-y-4">
        <Field label="AC Price" value={`₹${price.toLocaleString("en-IN")}`}>
          <input type="range" min={15000} max={300000} step={1000} value={price} onChange={(e) => setPrice(+e.target.value)} className="w-full accent-primary" />
        </Field>
        <Field label="Tenure" value={`${months} months`}>
          <input type="range" min={3} max={24} step={3} value={months} onChange={(e) => setMonths(+e.target.value)} className="w-full accent-primary" />
        </Field>
        <Field label="Interest Rate" value={`${rate}% p.a.`}>
          <input type="range" min={0} max={22} step={0.5} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full accent-primary" />
        </Field>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="Monthly EMI" value={`₹${Math.round(emi).toLocaleString("en-IN")}`} highlight />
        <Stat label="Total Interest" value={`₹${Math.round(interest).toLocaleString("en-IN")}`} />
        <Stat label="Total Payable" value={`₹${Math.round(total).toLocaleString("en-IN")}`} />
      </div>
    </div>
  );
}

function Field({ label, value, children }: { label: string; value: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl p-3 border ${highlight ? "border-primary/40 bg-primary/10" : "border-white/10 bg-white/5"}`}>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`text-sm font-bold mt-0.5 ${highlight ? "gradient-text" : ""}`}>{value}</div>
    </div>
  );
}
