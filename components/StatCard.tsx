export default function StatCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string | number;
  trend?: string;
}) {
  return (
    <div className="bg-white border border-border rounded-lg p-6">
      <p className="text-xs uppercase tracking-wider text-text-tertiary mb-2">{label}</p>
      <p className="text-3xl font-light text-text-primary mb-2">{value}</p>
      {trend && <p className="text-xs text-primary font-medium">↗ {trend}</p>}
    </div>
  );
}
