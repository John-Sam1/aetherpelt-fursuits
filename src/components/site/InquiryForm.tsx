import { CheckCircle2, Paperclip, TriangleAlert } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { checkFiles, rememberSent, validateInquiry, type InquiryInput } from "@/lib/inquiries";
import { prepareUploads, submitInquiry } from "@/lib/inquiries.functions";

const commissionTypes = ["Custom fursuit", "Artwork", "Accessory", "Personalized product", "Something else"];
const fursuitTypes = ["Full suit", "Partial suit", "Fursuit head", "Kemono suit", "Toony suit", "Custom character suit"];
const artworkTypes = ["Character illustration", "Digital painting", "Character sheet", "Reference sheet", "Concept artwork", "Custom portrait"];
const accessoryTypes = ["Tail", "Paws", "Ears", "Head accessory", "Wearable merchandise", "Custom accessory"];
const styles = ["Toony", "Kemono", "Semi-realistic", "Realistic", "Not sure yet"];
const budgets = ["Under $500", "$500 to $1,500", "$1,500 to $3,000", "$3,000 to $5,000", "Over $5,000", "Not sure yet"];

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string | undefined;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string }) => ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": `${id}-msg` })}
      <p id={`${id}-msg`} className={`mt-1 text-xs ${error ? "text-destructive" : "text-muted-foreground"}`}>
        {error ?? hint ?? ""}
      </p>
    </div>
  );
}

export function InquiryForm({ mode }: { mode: "fursuit" | "commission" | "contact" }) {
  const [type, setType] = useState(mode === "fursuit" ? "Custom fursuit" : "Artwork");
  const [accessories, setAccessories] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const submit = useServerFn(submitInquiry);
  const prepare = useServerFn(prepareUploads);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const fields: Record<string, string> = {};
    const add = (label: string, value: string) => {
      if (value) fields[label] = value;
    };
    if (mode === "contact") {
      add("Subject", get("subject"));
    } else {
      add("Commission type", type);
      if (type === "Custom fursuit") add("Fursuit type", get("fursuitType"));
      if (type === "Artwork") add("Artwork category", get("artworkType"));
      add("Accessories", accessories.join(", "));
      add("Character name", get("character"));
      add("Species", get("species"));
      add("Preferred style", get("style"));
      add("Colors", get("colors"));
      add("Budget range", get("budget"));
    }
    add("Country", get("country"));
    add("Message", get("message"));
    const input: InquiryInput = {
      type: mode,
      name: get("name"),
      email: get("email"),
      consent: data.get("consent") === "on",
      fields,
      files: [],
    };
    const found = validateInquiry(input);
    const fileProblem = checkFiles(files);
    if (fileProblem) found["files"] = fileProblem;
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length > 0) return;
    setSending(true);
    try {
      if (files.length > 0) {
        const slots = await prepare({
          data: { files: files.map((f) => ({ name: f.name, type: f.type, size: f.size })) },
        });
        if (!slots.ok) throw new Error("upload slots");
        for (const [i, slot] of slots.slots.entries()) {
          const file = files[i];
          if (!file) continue;
          const { error } = await supabase.storage
            .from("inquiry-files")
            .uploadToSignedUrl(slot.path, slot.token, file);
          if (error) throw error;
          input.files.push(slot.path);
        }
      }
      const result = await submit({ data: input });
      if (result.ok) {
        rememberSent(result.reference, mode);
        setSaved(result.reference);
        setFiles([]);
      } else setFailure(result.error);
    } catch {
      setFailure("Your request could not be sent. Nothing was saved. Please try again.");
    } finally {
      setSending(false);
    }
  }

  if (saved) {
    return (
      <div role="status" className="glass gradient-border rounded-3xl p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-cyan" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">Request Sent</h3>
        <p className="mt-2 text-muted-foreground">
          Your reference is <strong className="text-foreground">{saved}</strong>. The studio has received it and a person will reply by email.
        </p>
        <button type="button" className="btn-glass mt-6" onClick={() => setSaved(null)}>
          Write Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {mode !== "contact" && (
          <>
            <Field label="What Would You Like to Commission?">
              {(p) => (
                <select {...p} className="field" value={type} onChange={(e) => setType(e.target.value)}>
                  {commissionTypes.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              )}
            </Field>
            {type === "Custom fursuit" && (
              <Field label="Fursuit Type">
                {(p) => (
                  <select {...p} name="fursuitType" className="field">
                    {fursuitTypes.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </Field>
            )}
            {type === "Artwork" && (
              <Field label="Artwork Category">
                {(p) => (
                  <select {...p} name="artworkType" className="field">
                    {artworkTypes.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </Field>
            )}
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-medium">Accessories to Include (optional)</legend>
              <div className="flex flex-wrap gap-2">
                {accessoryTypes.map((a) => {
                  const on = accessories.includes(a);
                  return (
                    <label
                      key={a}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring ${
                        on ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() =>
                          setAccessories((prev) => (on ? prev.filter((x) => x !== a) : [...prev, a]))
                        }
                      />
                      {a}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <Field label="Character Name">
              {(p) => <input {...p} name="character" className="field" placeholder="e.g. Nova" maxLength={80} />}
            </Field>
            <Field label="Character Species">
              {(p) => <input {...p} name="species" className="field" placeholder="e.g. arctic fox, dragon, hybrid" maxLength={80} />}
            </Field>
            <Field label="Preferred Style">
              {(p) => (
                <select {...p} name="style" className="field">
                  {styles.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Budget Range" hint="Helps us advise you. These are not prices.">
              {(p) => (
                <select {...p} name="budget" className="field" defaultValue="Not sure yet">
                  {budgets.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              )}
            </Field>
            <div className="sm:col-span-2">
              <Field label="Colors">
                {(p) => <input {...p} name="colors" className="field" placeholder="e.g. teal body, cream belly, orange accents" maxLength={200} />}
              </Field>
            </div>
          </>
        )}

        <Field label="Your Name" error={errors["name"]}>
          {(p) => <input {...p} name="name" className="field" autoComplete="name" maxLength={100} />}
        </Field>
        <Field label="Email" error={errors["email"]}>
          {(p) => <input {...p} name="email" type="email" className="field" autoComplete="email" maxLength={200} />}
        </Field>
        <Field label="Country">
          {(p) => <input {...p} name="country" className="field" autoComplete="country-name" maxLength={80} />}
        </Field>
        {mode === "contact" && (
          <Field label="Subject">
            {(p) => <input {...p} name="subject" className="field" maxLength={120} />}
          </Field>
        )}
        <div className="sm:col-span-2">
          <Field label={mode === "contact" ? "Your Message" : "Special Requirements"} error={errors["message"]}>
            {(p) => <textarea {...p} name="message" rows={5} className="field" maxLength={2000} />}
          </Field>
        </div>

        {mode !== "contact" && (
          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-input p-4 text-sm has-focus-visible:outline-2 has-focus-visible:outline-ring">
              <Paperclip className="size-5 shrink-0 text-cyan" aria-hidden="true" />
              <span className="min-w-0">
                <span className="font-medium">Reference Images</span>
                <span className="block text-muted-foreground">
                  {files.length > 0
                    ? files.map((f) => f.name).join(", ")
                    : "Add up to 5 pictures of your character, 10 MB each. Only the studio can see them."}
                </span>
                {errors["files"] && <span className="block text-destructive">{errors["files"]}</span>}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              />
            </label>
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="consent" className="mt-1 size-4 accent-(--cyan)" aria-invalid={!!errors["consent"]} />
            <span>I agree that these details are kept so the studio can reply to my request.</span>
          </label>
          {errors["consent"] && <p className="mt-1 text-xs text-destructive">{errors["consent"]}</p>}
        </div>
      </div>

      {failure && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-2xl border border-destructive/50 bg-destructive/10 p-4 text-sm">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          {failure}
        </p>
      )}

      <button type="submit" disabled={sending} className="btn-rainbow mt-6 w-full sm:w-auto">
        {sending ? "Sending…" : mode === "contact" ? "Send My Message" : "Send My Request"}
      </button>
    </form>
  );
}
