// Privacy policy (RODO / GDPR) in three languages. Draft for staging — to be checked by the association
// (and ideally a lawyer) before go-live, and completed with the KRS number and registered address.

import type { Locale } from './i18n'
import { CONTACT_EMAIL } from './site'

export interface PolicySection { h: string; p?: string[]; list?: string[] }

const E = CONTACT_EMAIL

const pl: PolicySection[] = [
  { h: '1. Administrator danych', p: [
    `Administratorem Twoich danych osobowych jest Stowarzyszenie „Wiosenny Wiatr Wieje” z siedzibą w Warszawie [adres siedziby i numer KRS – do uzupełnienia] („W3”, „my”).`,
    `W sprawach dotyczących danych osobowych możesz kontaktować się z nami pod adresem: ${E}.`,
  ] },
  { h: '2. Jakie dane przetwarzamy', list: [
    'Formularz kontaktowy: imię i nazwisko, adres e-mail, temat i treść wiadomości.',
    'Formularz „Dołącz”: imię i nazwisko, adres e-mail, opcjonalnie telefon i nazwa organizacji, wybrana forma zaangażowania, treść wiadomości.',
    'Zgłoszenie na wydarzenie: imię i nazwisko, adres e-mail, opcjonalnie telefon, liczba uczestników i uwagi.',
    'Dane techniczne: adres IP i informacje o przeglądarce zapisywane krótkotrwale w logach serwera w celach bezpieczeństwa.',
    'Statystyki odwiedzin: zanonimizowane, zbiorcze dane (np. odwiedzane podstrony, kraj, typ urządzenia, źródło wejścia), bez plików cookie i bez identyfikowania Cię jako osoby.',
  ] },
  { h: '3. Cele i podstawy prawne', list: [
    'Odpowiedź na wiadomość i prowadzenie korespondencji – art. 6 ust. 1 lit. f RODO (nasz prawnie uzasadniony interes) oraz Twoja zgoda (art. 6 ust. 1 lit. a RODO).',
    'Obsługa zgłoszeń na wydarzenia i członkostwa – art. 6 ust. 1 lit. b RODO (działania na Twoje żądanie) oraz lit. f.',
    'Zapewnienie bezpieczeństwa serwisu i ochrona przed spamem – art. 6 ust. 1 lit. f RODO.',
    'Anonimowe statystyki odwiedzin w celu ulepszania serwisu i programu – art. 6 ust. 1 lit. f RODO.',
  ] },
  { h: '4. Odbiorcy danych', p: [
    'Twoje dane mogą być przekazywane wyłącznie podmiotom, które przetwarzają je w naszym imieniu na podstawie umów powierzenia:',
  ], list: [
    'Vercel Inc. – hosting serwisu i anonimowe statystyki (Vercel Web Analytics);',
    'Resend (Plus Five Five, Inc.) – wysyłka wiadomości e-mail z formularzy;',
    'dostawca naszej skrzynki pocztowej.',
  ] },
  { h: '5. Przekazywanie danych poza EOG', p: [
    'Vercel i Resend mają siedzibę w USA. Przekazywanie danych odbywa się na podstawie decyzji Komisji Europejskiej w sprawie EU-US Data Privacy Framework lub standardowych klauzul umownych zatwierdzonych przez Komisję Europejską.',
  ] },
  { h: '6. Okres przechowywania', list: [
    'Korespondencja: do czasu załatwienia sprawy, a następnie nie dłużej niż 12 miesięcy.',
    'Zgłoszenia na wydarzenia: do zakończenia wydarzenia i jego rozliczenia, nie dłużej niż 12 miesięcy.',
    'Logi serwera: do 30 dni.',
    'W przypadku wycofania zgody lub skutecznego sprzeciwu – niezwłocznie usuwamy dane.',
  ] },
  { h: '7. Twoje prawa', p: [
    'Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych, wniesienia sprzeciwu oraz wycofania zgody w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed jej wycofaniem). Aby skorzystać z tych praw, napisz na ' + E + '.',
    'Masz także prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).',
  ] },
  { h: '8. Dobrowolność', p: [
    'Podanie danych jest dobrowolne, ale niezbędne do odpowiedzi na wiadomość lub przyjęcia zgłoszenia. Nie podejmujemy decyzji w sposób zautomatyzowany ani nie profilujemy użytkowników.',
  ] },
  { h: '9. Pliki cookie', p: [
    'Serwis nie używa plików cookie ani podobnych technologii śledzących. Statystyki odwiedzin są zbierane bez cookies, w sposób zanonimizowany. Linki do Instagrama, LinkedIna i Facebooka prowadzą do serwisów zewnętrznych, które mają własne zasady prywatności.',
  ] },
  { h: '10. Zmiany polityki', p: [
    'Możemy aktualizować niniejszą politykę, np. w związku ze zmianą dostawców lub funkcji serwisu. Aktualna wersja jest zawsze dostępna na tej stronie.',
  ] },
]

const hu: PolicySection[] = [
  { h: '1. Az adatkezelő', p: [
    `Személyes adataid kezelője a varsói székhelyű Stowarzyszenie „Wiosenny Wiatr Wieje” egyesület [székhely és KRS-szám – kitöltendő] („W3”, „mi”).`,
    `Adatvédelmi ügyekben ezen a címen érsz el minket: ${E}.`,
  ] },
  { h: '2. Milyen adatokat kezelünk?', list: [
    'Kapcsolatfelvételi űrlap: név, e-mail-cím, az üzenet tárgya és szövege.',
    '„Csatlakozz” űrlap: név, e-mail-cím, opcionálisan telefonszám és szervezet neve, a választott kapcsolódási forma, üzenet.',
    'Eseményre jelentkezés: név, e-mail-cím, opcionálisan telefonszám, a résztvevők száma és megjegyzés.',
    'Technikai adatok: IP-cím és böngészőadatok, amelyeket a szerver naplói biztonsági okból rövid ideig tárolnak.',
    'Látogatottsági statisztika: anonimizált, összesített adatok (pl. megtekintett oldalak, ország, eszköztípus, forrás), sütik nélkül, személyes azonosítás nélkül.',
  ] },
  { h: '3. Az adatkezelés célja és jogalapja', list: [
    'Üzenetek megválaszolása, kapcsolattartás – GDPR 6. cikk (1) f) pont (jogos érdekünk) és hozzájárulásod (6. cikk (1) a) pont).',
    'Eseményjelentkezések és csatlakozási kérelmek kezelése – GDPR 6. cikk (1) b) pont (kérésedre tett lépések) és f) pont.',
    'A weboldal biztonsága, spamvédelem – GDPR 6. cikk (1) f) pont.',
    'Anonim látogatottsági statisztika a weboldal és a programok fejlesztéséhez – GDPR 6. cikk (1) f) pont.',
  ] },
  { h: '4. Kik ismerhetik meg az adatokat?', p: [
    'Adataidat kizárólag olyan szolgáltatók kezelhetik, amelyek adatfeldolgozási szerződés alapján, a mi megbízásunkból járnak el:',
  ], list: [
    'Vercel Inc. – tárhely és anonim statisztika (Vercel Web Analytics);',
    'Resend (Plus Five Five, Inc.) – az űrlapokból küldött e-mailek kézbesítése;',
    'e-mail-fiókunk szolgáltatója.',
  ] },
  { h: '5. Adattovábbítás az EGT-n kívülre', p: [
    'A Vercel és a Resend székhelye az USA-ban van. Az adattovábbítás az Európai Bizottság EU–USA adatvédelmi keretrendszerről (Data Privacy Framework) szóló határozata vagy a Bizottság által elfogadott általános szerződési feltételek alapján történik.',
  ] },
  { h: '6. Meddig őrizzük az adatokat?', list: [
    'Levelezés: az ügy lezárásáig, utána legfeljebb 12 hónapig.',
    'Eseményjelentkezések: az esemény lezárásáig és elszámolásáig, legfeljebb 12 hónapig.',
    'Szervernaplók: legfeljebb 30 napig.',
    'Hozzájárulás visszavonása vagy megalapozott tiltakozás esetén az adatokat haladéktalanul töröljük.',
  ] },
  { h: '7. Jogaid', p: [
    'Jogod van az adataidhoz való hozzáféréshez, azok helyesbítéséhez, törléséhez, az adatkezelés korlátozásához, az adathordozhatósághoz, a tiltakozáshoz, valamint ahhoz, hogy hozzájárulásodat bármikor visszavond (ez nem érinti a korábbi adatkezelés jogszerűségét). Ehhez írj nekünk: ' + E + '.',
    'Panaszt tehetsz a lengyel adatvédelmi hatóságnál (Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).',
  ] },
  { h: '8. Önkéntesség', p: [
    'Az adatok megadása önkéntes, de szükséges az üzenet megválaszolásához vagy a jelentkezés fogadásához. Automatizált döntéshozatalt és profilalkotást nem végzünk.',
  ] },
  { h: '9. Sütik (cookie-k)', p: [
    'A weboldal nem használ sütiket vagy hasonló követési technológiákat. A látogatottságot sütik nélkül, anonim módon mérjük. Az Instagram, LinkedIn és Facebook hivatkozások külső oldalakra vezetnek, amelyekre azok saját adatvédelmi szabályai vonatkoznak.',
  ] },
  { h: '10. A tájékoztató módosítása', p: [
    'A tájékoztatót frissíthetjük, például ha szolgáltatót vagy funkciót váltunk. Az aktuális változat mindig ezen az oldalon érhető el.',
  ] },
]

const en: PolicySection[] = [
  { h: '1. Data controller', p: [
    `The controller of your personal data is Stowarzyszenie „Wiosenny Wiatr Wieje”, an association registered in Warsaw [registered address and KRS number – to be added] (“W3”, “we”).`,
    `For any data-protection matter, contact us at: ${E}.`,
  ] },
  { h: '2. What data we process', list: [
    'Contact form: name, email address, subject and message.',
    '“Join us” form: name, email address, optionally phone number and organisation, the way you’d like to get involved, message.',
    'Event registration: name, email address, optionally phone number, number of participants and notes.',
    'Technical data: IP address and browser information kept briefly in server logs for security.',
    'Visitor statistics: anonymised, aggregated data (e.g. pages viewed, country, device type, referrer), without cookies and without identifying you personally.',
  ] },
  { h: '3. Purposes and legal bases', list: [
    'Replying to your message and corresponding with you – Art. 6(1)(f) GDPR (our legitimate interest) and your consent (Art. 6(1)(a) GDPR).',
    'Handling event registrations and membership requests – Art. 6(1)(b) GDPR (steps taken at your request) and Art. 6(1)(f).',
    'Keeping the website secure and preventing spam – Art. 6(1)(f) GDPR.',
    'Anonymous visitor statistics to improve the website and our programmes – Art. 6(1)(f) GDPR.',
  ] },
  { h: '4. Recipients', p: [
    'Your data may only be shared with service providers acting on our behalf under data-processing agreements:',
  ], list: [
    'Vercel Inc. – website hosting and anonymous statistics (Vercel Web Analytics);',
    'Resend (Plus Five Five, Inc.) – delivery of emails sent from the forms;',
    'our email provider.',
  ] },
  { h: '5. Transfers outside the EEA', p: [
    'Vercel and Resend are based in the USA. Transfers rely on the European Commission’s adequacy decision for the EU-US Data Privacy Framework or on the Standard Contractual Clauses adopted by the Commission.',
  ] },
  { h: '6. How long we keep data', list: [
    'Correspondence: until the matter is resolved, then for no longer than 12 months.',
    'Event registrations: until the event has taken place and been settled, no longer than 12 months.',
    'Server logs: up to 30 days.',
    'If you withdraw consent or successfully object, we delete the data without delay.',
  ] },
  { h: '7. Your rights', p: [
    'You have the right to access, rectify and erase your data, to restrict processing, to data portability, to object, and to withdraw consent at any time (without affecting the lawfulness of earlier processing). To exercise these rights, write to ' + E + '.',
    'You may also lodge a complaint with the Polish supervisory authority (Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warsaw, uodo.gov.pl).',
  ] },
  { h: '8. Voluntary provision', p: [
    'Providing your data is voluntary, but necessary for us to reply or accept your registration. We do not use automated decision-making or profiling.',
  ] },
  { h: '9. Cookies', p: [
    'This website does not use cookies or similar tracking technologies. Visits are measured anonymously without cookies. Links to Instagram, LinkedIn and Facebook lead to external sites governed by their own privacy policies.',
  ] },
  { h: '10. Changes', p: [
    'We may update this policy, for example when we change providers or website features. The current version is always available on this page.',
  ] },
]

export const PRIVACY: Record<Locale, PolicySection[]> = { pl, hu, en }
