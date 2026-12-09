import type { ReactElement } from "react";
import type { Organization as OrganizationType } from "../../model/types";

const defaultOrganization: OrganizationType = {
  name: "ABC Technologies Ltd.",
  details: "Dhaka, Bangladesh\nPhone: +8801712345678",
  logo: null,
};

interface OrganizationProps {
  organization?: OrganizationType;
}

function Organization({
  organization = defaultOrganization,
}: OrganizationProps): ReactElement {
  return (
    <div>
      {organization.logo && (
        <img
          src={organization.logo}
          alt={`${organization.name} logo`}
          className="max-h-16 max-w-28 object-contain"
        />
      )}
      <h2>{organization.name}</h2>
      <p className="whitespace-pre-line">
        <strong>Details:</strong> {organization.details || "Not provided"}
      </p>
    </div>
  );
}

export default Organization;
