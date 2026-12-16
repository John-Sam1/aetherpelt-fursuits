import { useEffect, useState } from "react";
import { listInquiries, subscribeInquiries, type Inquiry } from "@/lib/inquiries";

/** Inquiries saved in this browser. Empty until the page has loaded in the browser. */
export function useInquiries(): Inquiry[] {
  const [items, setItems] = useState<Inquiry[]>([]);
  useEffect(() => {
    const load = () => setItems(listInquiries());
    load();
    return subscribeInquiries(load);
  }, []);
  return items;
}
