import { usePreferences } from "../context/PreferencesContext";
function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="flex items-center gap-4 py-5 border-b last:border-0 cursor-pointer">
      <span className="flex-1">
        <strong className="block">{label}</strong>
        <span className="text-sm text-slate-500">{description}</span>
      </span>
      <input
        className="w-5 h-5 accent-indigo-600"
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}
export default function Settings() {
  const { preferences, update } = usePreferences();
  return (
    <>
      <h1 className="text-3xl font-bold">Settings</h1>
      <p className="text-slate-500 mt-1 mb-6">
        Personalize your Contactly experience.
      </p>
      <section className="card p-6 max-w-2xl">
        <h2 className="text-lg font-bold">Application preferences</h2>
        <Toggle
          label="Compact contact list"
          description="Show more contacts within the available screen space."
          checked={preferences.compact}
          onChange={(compact) => update({ compact })}
        />
        <Toggle
          label="Email notifications"
          description="Receive important account and security notifications."
          checked={preferences.emailNotifications}
          onChange={(emailNotifications) => update({ emailNotifications })}
        />
        <Toggle
          label="Confirm deletions"
          description="Ask before permanently deleting a contact or category."
          checked={preferences.confirmDelete}
          onChange={(confirmDelete) => update({ confirmDelete })}
        />
      </section>
      <section className="card p-6 max-w-2xl mt-5">
        <h2 className="text-lg font-bold">Data and privacy</h2>
        <p className="text-sm text-slate-500 mt-2">
          Your records remain private to your authenticated account. Use Export
          on the Contacts screen to download a backup.
        </p>
      </section>
    </>
  );
}
