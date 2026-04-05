import { STATUS_STYLES, STATUS_LABELS } from '../constants/status';

export default function StatusBadge({ status }) {
  const key = (status || "new").toLowerCase();

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[key] || STATUS_STYLES.new}`}>
      {STATUS_LABELS[key] || status}
    </span>
  );
}