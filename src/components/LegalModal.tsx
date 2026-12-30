import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  COMPANY_INFO,
  LEGAL_DOCUMENTS,
  type LegalSectionId,
} from '../data/companyInfo';
import '../styles/legal-modal.css';

interface LegalModalProps {
  activeSection: LegalSectionId | null;
  onSelectSection: (id: LegalSectionId) => void;
  onClose: () => void;
}

export default function LegalModal({
  activeSection,
  onSelectSection,
  onClose,
}: LegalModalProps) {
  useEffect(() => {
    if (!activeSection) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, onClose]);

  if (!activeSection) return null;

  const doc =
    LEGAL_DOCUMENTS.find((item) => item.id === activeSection) ??
    LEGAL_DOCUMENTS[0];

  return (
    <div
      className="vr-legal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="vr-legal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vr-legal-dialog-title"
      >
        <div className="vr-legal-head">
          <div>
            <p className="vr-legal-eyebrow">{doc.eyebrow}</p>
            <h2 id="vr-legal-dialog-title">{doc.title}</h2>
          </div>
          <button
            type="button"
            className="vr-legal-close"
            onClick={onClose}
            aria-label="Close legal and corporate disclosure"
          >
            <X size={18} />
          </button>
        </div>

        <div className="vr-legal-tabs" role="tablist" aria-label="Corporate and legal documents">
          {LEGAL_DOCUMENTS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === doc.id}
              className={tab.id === doc.id ? 'is-active' : undefined}
              onClick={() => onSelectSection(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="vr-legal-body">
          <p className="vr-legal-intro">{doc.intro}</p>
          {doc.sections.map((section) => (
            <section className="vr-legal-section" key={section.heading}>
              <h3>{section.heading}</h3>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="vr-legal-footer">
          <span>
            {COMPANY_INFO.legalEntityName} · CIN: {COMPANY_INFO.cin}
          </span>
          <span>
            <a href={`mailto:${COMPANY_INFO.contactEmail}`}>
              {COMPANY_INFO.contactEmail}
            </a>{' '}
            ·{' '}
            <a href={COMPANY_INFO.contactPhoneHref}>
              {COMPANY_INFO.contactPhone}
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
