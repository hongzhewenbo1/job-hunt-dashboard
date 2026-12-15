import { profile } from '../data/profile'
import type { JobTrack } from '../data/jobs'

export type LetterInput = {
  company: string
  role: string
  location?: string
  track?: JobTrack
  note?: string
  url?: string
}

export type LetterLang = 'de' | 'en'

function isAdjacent(track?: JobTrack): boolean {
  return track === 'product' || track === 'hr' || track === 'biztech'
}

function trackHook(track: JobTrack | undefined, lang: LetterLang): string {
  if (lang === 'de') {
    switch (track) {
      case 'ai':
        return `Aktuell schreibe ich meine Masterarbeit zu einem emotion-aware Conversational Voice Agent (Emotional TTS/STT, LLM, Web-Agent). Ergänzend habe ich u. a. an einem LLM-Chatbot-Projekt (Python, AWS, Datenbankanbindung) mitgearbeitet.`
      case 'security':
        return `Neben Software Engineering bringe ich Fundamente aus dem Modul IT Security sowie projektorientierte Erfahrung im Umgang mit Web-/API-Systemen mit.`
      case 'research':
        return `Meine Masterarbeit entsteht im Umfeld angewandter Sprach-/KI-Systeme (Emotional TTS/STT, Benchmarking, Web-Voice-Agent).`
      case 'product':
        return `Durch mein Informatikstudium verstehe ich technische Machbarkeit, und durch Projekte (u. a. LLM-Chatbot, Web-Apps) habe ich gelernt, Anforderungen zu strukturieren, mit Stakeholdern zu kommunizieren und Ergebnisse nachvollziehbar zu priorisieren. Zusätzlich arbeite ich selbstverständlich mit modernen AI-Tools.`
      case 'hr':
        return `Als Informatik-Absolvent (TU Berlin) kann ich technische Rollen und Anforderungsprofile realistisch einschätzen – von Software Engineering bis AI. Zusammen mit Deutsch C1, fließendem Englisch und Chinesisch als Muttersprache kann ich besonders gut zwischen Engineering-Teams, HR und internationalen (auch chinesischen) Stakeholdern vermitteln.`
      case 'biztech':
        return `Ich verbinde Informatik-Fachwissen mit starker Kommunikation auf Deutsch, Englisch und Chinesisch. Dadurch eigne ich mich für Schnittstellenrollen: Produkt-/Kundenkommunikation, technische Abstimmung, Implementation oder projektnahe Koordination.`
      case 'software':
      default:
        return `Ich bringe projekterprobte Erfahrung in Python, Java/Kotlin und Vue.js mit – u. a. Webanwendungen, LLM-gestützte Systeme und Evaluationsarbeit.`
    }
  }

  switch (track) {
    case 'ai':
      return `I am currently writing my master’s thesis on an emotion-aware conversational voice agent (emotional TTS/STT, LLMs, web voice agent). I have also built an LLM chatbot prototype (Python, AWS, database-backed Q&A).`
    case 'security':
      return `Alongside software engineering, I bring foundations from IT Security coursework and hands-on experience with web/API systems.`
    case 'research':
      return `My thesis focuses on applied speech/AI systems (emotional TTS/STT, benchmarking, web voice agents).`
    case 'product':
      return `My CS background helps me judge technical feasibility, while project work (LLM chatbot, web apps) trained me to structure requirements, talk to stakeholders, and prioritize outcomes. I also work comfortably with modern AI tooling.`
    case 'hr':
      return `As a CS graduate (TU Berlin), I can realistically assess technical roles — from software engineering to AI. With German C1, fluent English and native Chinese, I am strong at bridging engineering, HR and international (including Chinese) stakeholders.`
    case 'biztech':
      return `I combine CS knowledge with strong communication in German, English and Chinese — a fit for liaison roles such as product/customer communication, technical coordination, implementation or project support.`
    case 'software':
    default:
      return `I bring project experience in Python, Java/Kotlin and Vue.js — including web apps and LLM-assisted systems.`
  }
}

function closingLine(track: JobTrack | undefined, lang: LetterLang): string {
  if (lang === 'de') {
    if (track === 'hr') {
      return `Ich arbeite strukturiert, kommuniziere klar und möchte in einer People-/Recruiting-Rolle mit technischem Verständnis Verantwortung übernehmen.`
    }
    if (track === 'product' || track === 'biztech') {
      return `Ich arbeite strukturiert, lerne schnell und möchte in einer produkt- oder schnittstellennahen Rolle technische und geschäftliche Themen verbindlich zusammenführen.`
    }
    return `Ich arbeite strukturiert, lerne schnell und möchte in einem produktiven Team Verantwortung für konkrete Aufgaben übernehmen.`
  }

  if (track === 'hr') {
    return `I work in a structured way, communicate clearly, and want to take ownership in a people/recruiting role with real technical understanding.`
  }
  if (track === 'product' || track === 'biztech') {
    return `I work structured, learn fast, and want to connect technical and business topics reliably in a product or liaison role.`
  }
  return `I work structured, learn fast, and want to contribute reliably in a full-time team.`
}

export function generateCoverLetter(
  input: LetterInput,
  lang: LetterLang = 'de',
): string {
  const company = input.company.trim()
  const role = input.role.trim()
  const where = input.location?.trim() || 'Berlin'
  const hook = trackHook(input.track, lang)
  const close = closingLine(input.track, lang)
  const field =
    lang === 'de'
      ? isAdjacent(input.track)
        ? 'im IT-/technologiebezogenen Umfeld'
        : 'im IT-Bereich'
      : isAdjacent(input.track)
        ? 'in a technology-related role'
        : 'in software/IT'

  if (lang === 'de') {
    return [
      `Sehr geehrte Damen und Herren,`,
      ``,
      `mit großem Interesse bewerbe ich mich auf die Stelle „${role}“ bei ${company} (${where}).`,
      ``,
      `Ich absolviere derzeit meinen M.Sc. Informatik an der TU Berlin (Note bisher 1,7, englischsprachiges Programm) und suche eine reguläre Vollzeitstelle ${field}. ${hook}`,
      ``,
      `Deutsch beherrsche ich auf C1-Niveau, Englisch fließend, Chinesisch ist meine Muttersprache. ${close}`,
      ``,
      `Über die Gelegenheit zu einem Gespräch würde ich mich sehr freuen. Lebenslauf und weitere Unterlagen füge ich bei.`,
      ``,
      `Mit freundlichen Grüßen`,
      profile.name,
      profile.email,
      profile.city,
    ].join('\n')
  }

  return [
    `Dear Hiring Team,`,
    ``,
    `I am writing to apply for the ${role} position at ${company} (${where}).`,
    ``,
    `I am completing an M.Sc. in Computer Science at TU Berlin (current grade 1.7, English-taught) and looking for a full-time role ${field}. ${hook}`,
    ``,
    `I speak German at C1, English fluently, and Chinese natively. ${close}`,
    ``,
    `I would welcome the chance to discuss how I can contribute. My CV is attached.`,
    ``,
    `Kind regards,`,
    profile.name,
    profile.email,
    profile.city,
  ].join('\n')
}

export function generateShortPitch(
  input: LetterInput,
  lang: LetterLang = 'de',
): string {
  const company = input.company.trim()
  const role = input.role.trim()
  const adjacent = isAdjacent(input.track)

  if (lang === 'de') {
    return adjacent
      ? `Hallo, ich bewerbe mich auf „${role}“ bei ${company}. M.Sc. Informatik (TU Berlin, 1,7), Deutsch C1 / Englisch fließend / Chinesisch Muttersprache. Suche Vollzeit an der Schnittstelle Technik–Produkt/HR/Kommunikation – CV gerne nachreichen.`
      : `Hallo, ich bewerbe mich auf „${role}“ bei ${company}. M.Sc. Informatik (TU Berlin, 1,7), Software/AI-Projekte (Thesis: Voice Agent/LLM). Deutsch C1, Englisch fließend. Suche Vollzeit – CV gerne nachreichen.`
  }

  return adjacent
    ? `Hi — applying for ${role} at ${company}. M.Sc. CS TU Berlin (1.7). German C1 / fluent English / native Chinese. Looking for full-time at the tech–product/HR/liaison intersection — happy to share CV.`
    : `Hi — applying for ${role} at ${company}. M.Sc. CS TU Berlin (1.7), software/AI projects (voice agent thesis). German C1, fluent English. Looking for full-time — happy to share CV.`
}

export function guessTrack(role: string, note = ''): JobTrack {
  const text = `${role} ${note}`.toLowerCase()
  if (
    /(recruiter|recruiting|talent acquisition|hr |human resources|personal|personaler|招聘|人事)/.test(
      text,
    )
  ) {
    return 'hr'
  }
  if (
    /(product manager|product owner|product ops|produktmanager|产品)/.test(text)
  ) {
    return 'product'
  }
  if (
    /(customer success|solutions consultant|presales|pre-sales|implementation|account manager|projektkoordination|business analyst|对接|售前|客户成功)/.test(
      text,
    )
  ) {
    return 'biztech'
  }
  if (
    /(security|cyber|appsec|informationssicherheit|sicherheit)/.test(text)
  ) {
    return 'security'
  }
  if (
    /(llm|ai |artificial|machine learning|nlp|voice|conversational|genai|ki )/.test(
      text,
    )
  ) {
    return 'ai'
  }
  if (/(wissenschaft|research|fraunhofer|mitarbeiter)/.test(text)) {
    return 'research'
  }
  return 'software'
}
