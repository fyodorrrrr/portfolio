import { Suspense } from "react";
import CredentialsList from "@/components/CredentialsList";
import { credentials } from "@/data/credentials";

export const metadata = { title: "Credentials" };

export default function CredentialsPage() {
  return (
    <div className="project-detail">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Suspense fallback={null}>
        <CredentialsList items={credentials} variant="explorer" />
      </Suspense>
    </div>
  );
}
