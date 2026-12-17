import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState, type FormEvent } from "react";
import { Container, PageHero } from "@/components/site/Section";
import { supabase } from "@/integrations/supabase/client";
import { pageMeta } from "@/lib/brand";
import { inquiryStatuses, typeLabel, type InquiryStatus } from "@/lib/inquiries";
import { deleteInquiry, listInquiries, setInquiryStatus } from "@/lib/inquiries.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [...pageMeta("Owner dashboard", "Manage inquiries."), { name: "robots", content: "noindex" }],
  }),
  component: Admin,
});

function Admin() {
  const [email, setEmail] = useState<string | null | undefined>(undefined);
  const queryClient = useQueryClient();
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT") setEmail(session?.user.email ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
  }

  return (
    <>
      <PageHero eyebrow="Owner" title="Owner dashboard" intro="Review orders, commission requests, messages and questions passed on by the Furry Companion." />
      <Container className="space-y-6 py-16">
        {email === undefined && <p className="text-muted-foreground">Loading…</p>}
        {email === null && <SignIn />}
        {email && (
          <>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <p className="truncate text-sm text-muted-foreground">Signed in as {email}</p>
              <button type="button" className="btn-glass px-4! py-2! text-sm" onClick={signOut}>
                Sign out
              </button>
            </div>
            <Requests />
          </>
        )}
      </Container>
    </>
  );
}

function SignIn() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    setBusy(true);
    setNote(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setNote(error.message);
    } else {
      const { data: res, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      if (error) setNote(error.message);
      else if (!res.session) setNote("Check your email and open the confirmation link, then sign in here.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="glass mx-auto max-w-md space-y-4 rounded-3xl p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">{mode === "in" ? "Owner sign-in" : "Create the owner account"}</h2>
      <p className="text-sm text-muted-foreground">Only the studio owner's email can see requests.</p>
      <div>
        <label htmlFor="owner-email" className="mb-1.5 block text-sm font-medium">Email</label>
        <input id="owner-email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="owner-password" className="mb-1.5 block text-sm font-medium">Password</label>
        <input id="owner-password" name="password" type="password" required minLength={8} autoComplete={mode === "in" ? "current-password" : "new-password"} className="field" />
      </div>
      {note && <p role="alert" className="text-sm text-orange">{note}</p>}
      <button type="submit" disabled={busy} className="btn-rainbow w-full">
        {mode === "in" ? "Sign in" : "Create account"}
      </button>
      <button type="button" className="w-full text-sm text-cyan underline underline-offset-4" onClick={() => { setMode(mode === "in" ? "up" : "in"); setNote(null); }}>
        {mode === "in" ? "First time here? Create the owner account" : "I already have an account"}
      </button>
    </form>
  );
}

function Requests() {
  const queryClient = useQueryClient();
  const load = useServerFn(listInquiries);
  const setStatus = useServerFn(setInquiryStatus);
  const remove = useServerFn(deleteInquiry);
  const query = useQuery({ queryKey: ["inquiries"], queryFn: () => load() });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["inquiries"] });
  const status = useMutation({ mutationFn: (v: { id: string; status: InquiryStatus }) => setStatus({ data: v }), onSuccess: refresh });
  const del = useMutation({ mutationFn: (id: string) => remove({ data: { id } }), onSuccess: refresh });

  if (query.isPending) return <p className="text-muted-foreground">Loading requests…</p>;
  if (query.isError) return <p role="alert" className="text-destructive">Requests could not be loaded. Please reload the page.</p>;
  if (!query.data.owner)
    return <p role="alert" className="glass rounded-3xl p-6">This account is not the studio owner, so it cannot see requests.</p>;
  const items = query.data.items;
  return (
    <>
      {(status.isError || del.isError) && <p role="alert" className="text-destructive">That change could not be saved.</p>}
      {items.length === 0 && <p className="text-muted-foreground">No requests yet.</p>}
      {items.map((i) => (
        <article key={i.id} className="glass rounded-3xl p-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <div className="min-w-0">
              <h2 className="truncate font-sans text-lg font-semibold">
                {typeLabel[i.type]} · {i.reference}
              </h2>
              <p className="truncate text-sm text-muted-foreground">
                {i.name} · <a className="underline" href={`mailto:${i.email}`}>{i.email}</a> · {new Date(i.createdAt).toLocaleString()}
              </p>
            </div>
            <select
              aria-label={`Status of ${i.reference}`}
              className="field w-auto"
              value={i.status}
              onChange={(e) => status.mutate({ id: i.id, status: e.target.value as InquiryStatus })}
            >
              {inquiryStatuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {Object.entries(i.fields).map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="whitespace-pre-wrap">{v}</dd>
              </div>
            ))}
            {i.files.length > 0 && (
              <div>
                <dt className="text-muted-foreground">Reference files (names only)</dt>
                <dd>{i.files.join(", ")}</dd>
              </div>
            )}
          </dl>
          <button type="button" className="btn-glass mt-4 px-4! py-2! text-sm" onClick={() => del.mutate(i.id)}>
            Delete request
          </button>
        </article>
      ))}
    </>
  );
}
