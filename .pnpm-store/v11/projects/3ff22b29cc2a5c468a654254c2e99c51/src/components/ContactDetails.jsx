import {
  Building2,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Star,
  X,
} from "lucide-react";
export default function ContactDetails({ contact, onClose, onEdit }) {
  const rows = [
    [Mail, contact.email],
    [Phone, contact.phone],
    [
      Building2,
      [contact.jobTitle, contact.company].filter(Boolean).join(" at "),
    ],
    [MapPin, contact.address],
    [Calendar, contact.birthday?.slice(0, 10)],
  ];
  return (
    <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
      <article className="card w-full max-w-lg p-6">
        <div className="flex justify-between">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-700 grid place-items-center text-2xl font-bold">
              {contact.firstName[0]}
              {contact.lastName?.[0]}
            </div>
            <div>
              <h2 className="text-2xl font-bold">
                {contact.firstName} {contact.lastName}
              </h2>
              <p className="text-slate-500">
                {contact.category?.name || "Uncategorized"}
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>
        {contact.favorite && (
          <p className="mt-5 text-amber-600 flex gap-2 text-sm font-semibold">
            <Star size={17} fill="currentColor" />
            Favorite contact
          </p>
        )}
        <div className="mt-5 space-y-4">
          {rows
            .filter(([, v]) => v)
            .map(([Icon, value], i) => (
              <div className="flex gap-3" key={i}>
                <Icon size={19} className="text-slate-400 shrink-0" />
                <span>{value}</span>
              </div>
            ))}
        </div>
        {contact.notes && (
          <div className="bg-slate-50 rounded-xl p-4 mt-5">
            <p className="label">Notes</p>
            <p className="text-sm whitespace-pre-wrap">{contact.notes}</p>
          </div>
        )}
        <div className="flex justify-end gap-3 mt-6">
          <button className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={onEdit}>
            Edit contact
          </button>
        </div>
      </article>
    </div>
  );
}
