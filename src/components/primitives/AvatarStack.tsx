/**
 * Avatar stack — who was on the call. Initials only, never photographs.
 *
 * The `absent` flag is doing real work. A person who was invited and did not
 * come renders as a dashed, unfilled circle, so the shape of a single-threaded
 * deal is visible in a 24px row: three solid circles and one outline that has
 * been an outline for nine weeks.
 */

export type Attendee = {
  id: string;
  initials: string;
  name: string;
  absent?: boolean;
};

export default function AvatarStack({
  attendees,
  label,
}: {
  attendees: Attendee[];
  label?: string;
}) {
  return (
    <div className="avatar-stack">
      {attendees.map((attendee) => (
        <span
          key={attendee.id}
          className={`avatar${attendee.absent ? " avatar--absent" : ""}`}
          title={
            attendee.absent ? `${attendee.name} — invited, did not attend` : attendee.name
          }
        >
          {attendee.initials}
        </span>
      ))}
      {label ? <span className="avatar-stack__label">{label}</span> : null}
    </div>
  );
}
