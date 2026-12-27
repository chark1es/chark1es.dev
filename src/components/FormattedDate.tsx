/** A calendar date, read in UTC so it never shifts with the reader's zone. */
export default function FormattedDate({ date }: { date: Date }) {
    return (
        <time dateTime={date.toISOString().slice(0, 10)}>
            {date.toLocaleDateString("en-us", {
                year: "numeric",
                month: "short",
                day: "numeric",
                timeZone: "UTC",
            })}
        </time>
    );
}
