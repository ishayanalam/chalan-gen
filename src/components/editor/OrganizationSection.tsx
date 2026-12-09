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

  const summaryText =
    invoice.organization.name.trim() || "Tap to set shop name & logo";

  return (
    <Section
      title="Organization"
      collapsible
      defaultOpen={false}
      summaryText={summaryText}
    >
      <div className="space-y-2">
        <LogoUpload
          logo={invoice.organization.logo}
          onChange={(logo) => updateOrganization({ logo })}
        />
        <Field label="Shop name">
          <TextInput
            className="w-full"
            placeholder="Your shop or business name"
            value={invoice.organization.name}
            onChange={(name) => updateOrganization({ name })}
          />
        </Field>
        <Field label="Details">
          <TextArea
            className="w-full"
            rows={2}
            placeholder="Address, phone, or tagline"
            value={invoice.organization.details}
            onChange={(details) => updateOrganization({ details })}
          />
        </Field>
      </div>
    </Section>
  );
}
