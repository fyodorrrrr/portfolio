import CurtainLink from "./CurtainLink";
import CredentialsList from "./CredentialsList";
import { credentials } from "@/data/credentials";

const LIMIT_PER_CATEGORY = 2;
const HIDDEN_ON_HOME = ["Participations & Events"];

export default function Credentials() {
  const homeItems = credentials.filter((c) => !HIDDEN_ON_HOME.includes(c.category));

  const counts = {};
  for (const { category } of homeItems) counts[category] = (counts[category] ?? 0) + 1;
  const hasMore =
    homeItems.length < credentials.length || Object.values(counts).some((n) => n > LIMIT_PER_CATEGORY);

  return (
    <section id="credentials" className="entry" data-reveal>
      <div className="credentials-head">
        <h2 className="section-intro-title">
          credentials,
          <span>training &amp; recognition</span>
        </h2>
      </div>

      <CredentialsList items={homeItems} limitPerCategory={LIMIT_PER_CATEGORY}>
        {hasMore && (
          <div className="credentials-more-wrap">
            <CurtainLink href="/credentials" className="credentials-more">
              <span>View all credentials</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 8h10M8 3l5 5-5 5" />
              </svg>
            </CurtainLink>
          </div>
        )}
      </CredentialsList>
    </section>
  );
}
