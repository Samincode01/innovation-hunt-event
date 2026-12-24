import { applicationsData, involveRolesData } from "@/data/communityData";
import ActionButton from "./ActionButton";

export default function InvolveCards() {
  return (
    <div className="grid two">
      {involveRolesData.map((role) => {
        const applicationUrl = applicationsData[role.applicationKey];
        return (
          <div className="card" key={role.id}>
            <div className="body">
              <div className="icon">{role.icon}</div>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
              <ActionButton
                label={applicationUrl ? role.activeLabel : role.pendingLabel}
                href={applicationUrl}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
