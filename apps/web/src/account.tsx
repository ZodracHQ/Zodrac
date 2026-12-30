import { useState } from "react";
import { type Me, save, signedOut, useRead } from "./api.ts";
import { type Language, setLanguage, useText } from "./i18n.ts";
import { ErrorLine, onSubmit, tell, useAction } from "./ui.tsx";

function LanguageChoice() {
  const { t, language } = useText();
  return (
    <label>{t.language}
      <select value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
    </label>
  );
}

export function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const { t } = useText();
  const about = useRead<{ sign_up_open: boolean; empty: boolean }>("/about");
  const [chosen, setChosen] = useState<"in" | "up" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { busy, error, run } = useAction();
  const mode = about.data?.sign_up_open ? (chosen ?? (about.data.empty ? "up" : "in")) : "in";
  const submit = () =>
    void run(async () => {
      if (mode === "up") {
        await save("POST", "/auth/sign-up/email", { name: name.trim(), email, password });
        // Days begin and end where the person is, not where the server is.
        const time_zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        await save("PATCH", "/v1/me/settings", { time_zone }).catch(() => {});
      } else {
        await save("POST", "/auth/sign-in/email", { email, password });
      }
      onSignedIn();
    });
  return (
    <main className="sign-in">
      <div className="card">
        <p className="brand"><img src="/icon.svg" alt="" width={36} height={36} /> Zodrac</p>
        <h1>{mode === "up" ? t.signUp : t.signIn}</h1>
        {mode === "up" && about.data?.empty && <p className="quiet">{t.firstAccount}</p>}
        <form className="fields" onSubmit={onSubmit(submit)}>
          {mode === "up" && <label>{t.name}<input dir="auto" required maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} /></label>}
          <label>{t.email}<input type="email" dir="ltr" required autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>{t.password}
            <input
              type="password"
              dir="ltr"
              required
              minLength={mode === "up" ? 12 : undefined}
              maxLength={128}
              autoComplete={mode === "up" ? "new-password" : "current-password"}
              aria-describedby={mode === "up" ? "password-hint" : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {mode === "up" && <p className="quiet" id="password-hint">{t.passwordHint}</p>}
          <ErrorLine error={error ?? about.error} />
          <button className="button main" disabled={busy}>{mode === "up" ? t.signUp : t.signIn}</button>
        </form>
        {about.data?.sign_up_open && (
          <button type="button" className="button" onClick={() => setChosen(mode === "up" ? "in" : "up")}>
            {mode === "up" ? t.haveAccount : t.noAccount}
          </button>
        )}
        <div className="fields"><LanguageChoice /></div>
      </div>
    </main>
  );
}

export function SettingsPage({ me }: { me: Me }) {
  const { t } = useText();
  const { busy, error, run } = useAction();
  const zones = [...new Set([me.settings.time_zone, "UTC", ...Intl.supportedValuesOf("timeZone")])].sort();
  const set = (edit: Partial<Me["settings"]>) =>
    void run(async () => {
      await save("PATCH", "/v1/me/settings", edit);
      tell(t.saved);
    });
  return (
    <>
      <h1>{t.settings}</h1>
      <section className="card fields">
        <LanguageChoice />
        <label>{t.timeZone}
          <select value={me.settings.time_zone} disabled={busy} onChange={(event) => set({ time_zone: event.target.value })}>
            {zones.map((zone) => <option key={zone}>{zone}</option>)}
          </select>
        </label>
        <label>{t.returnSlot}
          <select value={me.settings.return_slot} disabled={busy} onChange={(event) => set({ return_slot: Number(event.target.value) })}>
            {[1, 2, 3, 4, 5, 6, 7].map((count) => <option key={count}>{count}</option>)}
          </select>
        </label>
        <ErrorLine error={error} />
      </section>
      <section className="card">
        <h2>{t.yourData}</h2>
        <p className="quiet">{t.exportNote}</p>
        <a className="button" href="/v1/export" download="zodrac-export.json">{t.export}</a>
      </section>
      <ChangePassword />
    </>
  );
}

function ChangePassword() {
  const { t } = useText();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const { busy, error, run } = useAction();
  const submit = () =>
    void run(async () => {
      await save("POST", "/auth/change-password", { currentPassword: current, newPassword: next, revokeOtherSessions: true });
      setCurrent("");
      setNext("");
      tell(t.passwordChanged);
    });
  return (
    <form className="card fields" onSubmit={onSubmit(submit)}>
      <h2>{t.changePassword}</h2>
      <label>{t.currentPassword}<input type="password" dir="ltr" required autoComplete="current-password" value={current} onChange={(event) => setCurrent(event.target.value)} /></label>
      <label>{t.newPassword}<input type="password" dir="ltr" required minLength={12} maxLength={128} autoComplete="new-password" aria-describedby="new-password-hint" value={next} onChange={(event) => setNext(event.target.value)} /></label>
      <p className="quiet" id="new-password-hint">{t.passwordHint}</p>
      <ErrorLine error={error} />
      <div className="row end"><button className="button main" disabled={busy}>{t.changePassword}</button></div>
    </form>
  );
}

export async function signOut() {
  await save("POST", "/auth/sign-out", {});
  // The next person at this device should not find unsaved words.
  for (const key of Object.keys(localStorage)) if (key.startsWith("zodrac.draft.")) localStorage.removeItem(key);
  signedOut.set(true);
}
