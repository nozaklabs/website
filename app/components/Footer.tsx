import { COMPANY, LURNIALP } from "../company";
import Fold from "./Fold";

// Legal block: the legal name and the tax registration no. only (owner ruling,
// 17 December 2026). No address, no Arabic name, no commercial register no.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="legal">
          <p>
            <Fold id="foot" className="mk" />
            {COMPANY.legalNameEn}
          </p>
          <p>Tax Registration No. {COMPANY.taxRegistrationNo}</p>
          <p style={{ gridColumn: "1 / -1" }}>
            © {year} {COMPANY.name}. All rights reserved. {LURNIALP.name} is a product of {COMPANY.name}.
          </p>
        </div>
        <div className="flinks">
          <a href={LURNIALP.url} target="_blank" rel="noopener noreferrer" aria-label="lurniALP website">
            lurniALP
          </a>
        </div>
      </div>
    </footer>
  );
}
