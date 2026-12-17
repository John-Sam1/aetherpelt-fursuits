import { useEffect, useState } from "react";
import { listSent, subscribeSent, type SentRequest } from "@/lib/inquiries";

/** Requests sent from this browser. Empty until the page has loaded in the browser. */
export function useSentRequests(): SentRequest[] {
  const [items, setItems] = useState<SentRequest[]>([]);
  useEffect(() => {
    const load = () => setItems(listSent());
    load();
    return subscribeSent(load);
  }, []);
  return items;
}
