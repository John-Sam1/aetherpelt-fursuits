import { typeLabel } from "@/lib/inquiries";
import { useInquiries } from "./useInquiries";

export function MyRequests() {
  const items = useInquiries();
  if (items.length === 0) return null;
  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-xl font-semibold">Your requests on this device</h3>
      <ul className="mt-4 divide-y divide-border">
        {items.map((i) => (
          <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
            <div className="min-w-0">
              <p className="truncate font-medium">
                {typeLabel[i.type]} · {i.id}
              </p>
              <p className="text-sm text-muted-foreground">
                {new Date(i.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" })}
              </p>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">{i.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
