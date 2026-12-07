import { Section } from "./Section";
import { Field } from "./Field";
import { TextInput } from "./TextInput";
import { inputClass } from "../ui/inputClass";

import { LogoUpload } from "./LogoUpload";

import type { Invoice, Organization } from "../../model/types";
import type { ReactElement } from "react";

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
    <>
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
            <textarea
              className={`${inputClass} w-full resize-none`}
              rows={2}
              value={invoice.organization.details}
              onChange={(e) => updateOrganization({ details: e.target.value })}
            />
          </Field>
        </div>
      </Section>
    </>
  );
}
