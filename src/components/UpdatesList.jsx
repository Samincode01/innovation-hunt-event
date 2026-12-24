import { updatesData } from "@/data/roundData";

export default function UpdatesList({ updates = updatesData }) {
  return (
    <>
      {updates.map((update) => (
        <div className="rowline" key={update.title}>
          <div>
            <strong>{update.title}</strong>
            <p>{update.text}</p>
          </div>
        </div>
      ))}
    </>
  );
}
