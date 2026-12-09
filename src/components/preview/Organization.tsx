import type { Organization as OrganizationType } from "../../model/types";

const organization: OrganizationType = {
  name: "ABC Technologies Ltd.",
  address: "Dhaka, Bangladesh",
  phoneNumber: "+8801712345678",
};

function Organization() {
  return (
    <div>
      <h2>{organization.name}</h2>
      <p>
        <strong>Address:</strong> {organization.address ?? "Not provided"}
      </p>
      <p>
        <strong>Phone Number:</strong>{" "}
        {organization.phoneNumber ?? "Not provided"}
      </p>
    </div>
  );
}
export default Organization;