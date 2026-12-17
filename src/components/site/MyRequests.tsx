import { typeLabel } from "@/lib/inquiries";
import { useSentRequests } from "./useInquiries";

export function MyRequests() {
  const items = useSentRequests();
  if (items.length === 0) return null;
  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-xl font-semibold">Requests you sent from this device</h3>
      <p className="mt-1 text-sm text-muted-foreground">Quote the reference when you write to the studio.</p>
      <ul className="mt-4 divide-y divide-border">
        {items.map((i) => (
          <li key={i.reference} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
            <p className="truncate font-medium">
              {typeLabel[i.type]} · {i.reference}
            </p>
            <span className="text-sm text-muted-foreground">
              {new Date(i.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
