import { ArrowRight, Check } from 'lucide-react';
import { languages, type Language } from '../data/levels';
import { LanguageIcon } from './Icons';

const options: { language: Language; label: string }[] = [
  { language: 'python', label: 'PYTHON' },
  { language: 'swift', label: 'SWIFT' },
  { language: 'csharp', label: 'C#' },
];

/** Open play: pick a coding language and go. No account; progress stays in this browser. */
export default function StudentLogin({ language, onLanguage, onStart }: {
  language: Language;
  onLanguage: (language: Language) => void;
  onStart: () => void;
}) {
  return <section className="student-login" aria-label="Choose a language">
    <div className="login-heading"><span className="eyebrow">CHOOSE YOUR LANGUAGE</span><h1>Enter your journey.</h1></div>
    <div className="language-cards grade-cards">
      {options.map(option => <button key={option.language} type="button" className={`language-card ${option.language}-card ${language === option.language ? 'selected' : ''}`} aria-pressed={language === option.language} aria-label={languages[option.language].displayName} onClick={() => onLanguage(option.language)}>
        <span className="selected-check"><Check size={12} strokeWidth={3} /></span><LanguageIcon language={option.language} /><strong>{option.label}</strong><span className="card-caption">4 ARENAS</span>
      </button>)}
    </div>
    <form onSubmit={event => { event.preventDefault(); onStart(); }}>
      <button className="primary-button login-button">START MY JOURNEY <ArrowRight size={20} /></button>
    </form>
    <span className="login-language">Free to play. Your stars and best scores are saved on this device.</span>
  </section>;
}
