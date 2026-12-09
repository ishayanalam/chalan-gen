import type { ReactElement } from "react";
import type { Invoice, Organization } from "../../model/types";
import { Field } from "./Field";
import { LogoUpload } from "./LogoUpload";
import { Section } from "./Section";
import { TextArea } from "./TextArea";
import { TextInput } from "./TextInput";

interface OrganizationSectionProps {
  invoice: Invoice;
  onChange: (next: Invoice) => void;
}

export default function OrganizationSection({
  invoice,
  onChange,
}: OrganizationSectionProps): ReactElement {
  function updateOrganization(changes: Partial<Organization>): void {
    onChange({
      ...invoice,
      organization: { ...invoice.organization, ...changes },
    });
  }

  return (
    <Section title="Organization" collapsible>
      <div className="space-y-2">
        <LogoUpload
          logo={invoice.organization.logo}
          onChange={(logo) => updateOrganization({ logo })}
        />
        <Field label="Name">
          <TextInput
            className="w-full"
            value={invoice.organization.name}
            onChange={(name) => updateOrganization({ name })}
          />
        </Field>
        <Field label="Address and details">
          <TextArea
            className="w-full"
            rows={2}
            value={invoice.organization.details}
            onChange={(details) => updateOrganization({ details })}
          />
        </Field>
      </div>
    </Section>
  );
}
