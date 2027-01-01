'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader, ScreenSkeleton, Panel } from '@/components/ds';
import { HubBar } from '@/components/abroad/HubBar';
import { Flag } from '@/components/abroad/Flag';
import { COUNTRIES } from '@/lib/content/countries';
import { adviseDestinations, ADVISER_FX, DEFAULT_ADVISER, type AdviserOptions, type AdviserGoal, type BudgetVerdict } from '@/lib/abroad/adviser';
import { countryHref } from '@/lib/abroad/countries';
import type { StudyAbroadProfile, EducationLevel, GradeScale, StudyLanguagePreference, Country } from '@/lib/models';
import type { DegreeLevel } from '@/lib/constants';
import { toggleShortlist } from '@/lib/engine';
import { cn } from '@/lib/utils';

const fieldClass = 'w-full h-11 rounded-xl border bg-card px-3 text-sm';
const regions = [...new Set(COUNTRIES.map(c => c.region))];
const degrees = [['bachelors', "Bachelor’s", 'স্নাতক'], ['masters', "Master’s", 'স্নাতকোত্তর'], ['phd', 'PhD', 'পিএইচডি']] as const;
const goals = [['affordability', 'Lowest practical cost', 'কম খরচ'], ['scholarship', 'Scholarship opportunities', 'স্কলারশিপের সুযোগ'], ['academicFit', 'My subject and academic fit', 'পছন্দের বিষয় ও যোগ্যতা'], ['postStudyWork', 'Post-study career options', 'পড়াশোনার পর কাজের সুযোগ']] as const;

export default function AdviserPage() {
  const { locale } = useLocale();
  const { profile, updateProfile } = useProfile();
  const tr = (en: string, bn: string) => locale === 'bn' ? bn : en;
  if (!profile) return <ScreenSkeleton />;
  return <div className="mx-auto max-w-3xl space-y-5">
    <PageHeader title={tr('MINO Study Abroad Adviser', 'MINO স্টাডি অ্যাব্রড অ্যাডভাইজার')} subtitle={tr('A personal research plan, without reading every country guide.', 'সব দেশের গাইড না পড়েই নিজের জন্য উপযুক্ত পরিকল্পনা খুঁজুন।')} />
    <HubBar />
    <Adviser initial={profile.abroad} onSave={(next) => updateProfile(p => ({ ...p, abroad: { ...p.abroad, degreeLevel: next.degreeLevel, targetIntake: next.targetIntake, subject: next.subject, annualBudget: next.annualBudget, adviser: next.adviser, student: { ...p.abroad.student, ...next.student } } }))} shortlist={profile.abroad.preferredCountryCodes ?? []} onShortlist={code => updateProfile(p => ({ ...p, abroad: toggleShortlist(p.abroad, code) }))} />
  </div>;
}

function Adviser({ initial, onSave, shortlist, onShortlist }: { initial: StudyAbroadProfile; onSave: (p: StudyAbroadProfile) => void; shortlist: string[]; onShortlist: (code: string) => void }) {
  const { locale } = useLocale();
  const tr = (en: string, bn: string) => locale === 'bn' ? bn : en;
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<StudyAbroadProfile>(initial);
  const [opts, setOpts] = useState<AdviserOptions>(initial.adviser ?? DEFAULT_ADVISER);
  const [budget, setBudget] = useState(initial.annualBudget?.amount.toString() ?? '');
  const [currency, setCurrency] = useState(initial.annualBudget?.currency ?? 'BDT');
  const [grade, setGrade] = useState(initial.student?.result?.value.toString() ?? '');
  const [scale, setScale] = useState<GradeScale>(initial.student?.result?.scale ?? 'cgpa-5');
  const [ielts, setIelts] = useState(initial.student?.english?.ielts?.toString() ?? '');
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [submitted, setSubmitted] = useState<StudyAbroadProfile | null>(null);
  const education = draft.student?.education?.level ?? '';
  const studyLanguage = draft.student?.preferences?.studyLanguage ?? 'either';
  const maximum = scale === 'cgpa-4' ? 4 : scale === 'cgpa-5' ? 5 : scale === 'percentage' ? 100 : undefined;
  const gradeValid = grade === '' || (Number.isFinite(Number(grade)) && Number(grade) > 0 && (maximum === undefined || Number(grade) <= maximum));
  const ieltsValid = ielts === '' || (Number.isFinite(Number(ielts)) && Number(ielts) >= 0 && Number(ielts) <= 9 && Number.isInteger(Number(ielts) * 2));
  const budgetValid = budget === '' || (Number.isFinite(Number(budget)) && Number(budget) > 0 && Number(budget) <= 1e12);
  const valid = step === 0 ? !!draft.degreeLevel && ['bachelors','masters','phd'].includes(draft.degreeLevel) && gradeValid && ieltsValid : step === 1 ? budgetValid : true;
  const toggle = <T,>(items: T[], value: T) => items.includes(value) ? items.filter(x => x !== value) : [...items, value];
  const opt = <T,>(selected: boolean, onClick: () => void, label: T) => <button type="button" aria-pressed={selected} onClick={onClick} className={cn('min-h-11 rounded-xl border px-3 py-2 text-left text-sm transition-colors', selected ? 'border-brand bg-brand-soft font-medium text-brand' : 'bg-card hover:border-foreground/30')}>{String(label)}</button>;
  const label = (en: string, bn: string) => <span className="text-sm font-medium">{tr(en,bn)}</span>;
  const submit = () => {
    const next: StudyAbroadProfile = { ...draft, subject: draft.subject?.trim() || undefined, annualBudget: budget ? { amount: Number(budget), currency } : undefined, adviser: opts,
      student: { ...draft.student, result: grade ? { value: Number(grade), scale } : undefined, english: { ...draft.student?.english, ielts: ielts === '' ? undefined : Number(ielts) }, preferences: { ...draft.student?.preferences, studyLanguage }, updatedAt: new Date().toISOString() } };
    onSave(next); setSubmitted(next); setShowAll(false); setStep(3);
  };
  const money = (amount: number, c: string) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-US', { style: 'currency', currency: c === 'RM' ? 'MYR' : c, maximumFractionDigits: 0 }).format(amount);
  const verdict = (status: BudgetVerdict) => ({
    'within-estimate': tr('Tuition + living estimate within budget', 'টিউশন ও থাকা-খাওয়ার হিসাব বাজেটের মধ্যে'),
    partial: tr('Known costs within budget; total unknown', 'যাচাই করা খরচ বাজেটের মধ্যে; মোট খরচ অজানা'),
    stretch: tr('Some estimates exceed your budget', 'কিছু হিসাব বাজেট ছাড়িয়ে যেতে পারে'),
    above: tr('Known costs above your budget', 'জানা খরচ বাজেটের বেশি'),
    unknown: tr('Budget cannot be assessed yet', 'বাজেট যাচাইয়ের জন্য আরও তথ্য দরকার'),
    'no-budget': tr('No budget provided', 'বাজেট দেওয়া হয়নি'),
  })[status];
  if (step === 3 && submitted) {
    const report = adviseDestinations(submitted, opts);
    const results = showAll ? report.results : report.results.slice(0, 3);
    return <div className="space-y-5">
      <Panel className="space-y-3 border-brand/30 bg-brand-soft/30">
        <div className="flex items-center gap-2 text-brand"><CheckCircle2 className="size-5" /><strong>{tr('Your personal research shortlist','আপনার ব্যক্তিগত গবেষণার শর্টলিস্ট')}</strong></div>
        <p className="text-sm text-muted-foreground">{tr('Compared','তুলনা করা হয়েছে')} {report.considered} {tr('destinations. These are research leads, not admission or visa predictions.','টি গন্তব্য। এগুলো গবেষণার প্রস্তাব, ভর্তি বা ভিসার পূর্বাভাস নয়।')}</p>
        <div className="flex flex-wrap gap-2 text-xs">{[degrees.find(d => d[0] === submitted.degreeLevel)?.[locale === 'bn' ? 2 : 1], submitted.subject, submitted.targetIntake && (submitted.targetIntake.year + '-' + String(submitted.targetIntake.month).padStart(2,'0')), submitted.student?.result && (submitted.student.result.value + ' ' + submitted.student.result.scale), submitted.annualBudget && money(submitted.annualBudget.amount, submitted.annualBudget.currency), submitted.student?.english?.ielts !== undefined && 'IELTS ' + submitted.student.english.ielts].filter(Boolean).map((v,i) => <span key={i} className="rounded-full bg-card px-3 py-1.5">{v}</span>)}</div>
        <Button variant="outline" size="sm" onClick={() => setStep(0)}>{tr('Edit answers','উত্তর পরিবর্তন করুন')}</Button>
      </Panel>
      {!results.length && <Panel>{tr('No reviewed guide matches your destination filters. Broaden your preferences to continue.','আপনার পছন্দ অনুযায়ী যাচাই করা গাইড পাওয়া যায়নি। দেশ বা অঞ্চল পরিবর্তন করুন।')}</Panel>}
      {results.map(r => <Panel key={r.country.code} className="space-y-4">
        <div className="flex items-start gap-3"><Flag country={r.country} className="text-3xl" /><div className="flex-1"><h2 className="text-lg font-semibold">{r.country.name}</h2><p className="text-xs text-muted-foreground">{r.country.region} · {tr('Guide checked','গাইড যাচাই')} {r.guide.checkedAt}</p></div><Button variant="outline" size="sm" aria-pressed={shortlist.includes(r.country.code)} onClick={() => onShortlist(r.country.code)}>{shortlist.includes(r.country.code) ? <BookmarkCheck /> : <Bookmark />}{shortlist.includes(r.country.code) ? tr('Saved','সংরক্ষিত') : tr('Save','সংরক্ষণ')}</Button></div>
        <div className="rounded-xl bg-muted/50 p-3 space-y-2">
          <p className={cn('font-medium text-sm', r.budgetCheck.verdict === 'above' || r.budgetCheck.verdict === 'stretch' ? 'text-amber-700 dark:text-amber-400' : '')}>{verdict(r.budgetCheck.verdict)}</p>
          {r.budgetCheck.range && <p className="text-xl font-semibold tabular-nums">{money(r.budgetCheck.range.min, r.budgetCheck.range.currency)}{r.budgetCheck.range.max !== r.budgetCheck.range.min && ' – ' + money(r.budgetCheck.range.max, r.budgetCheck.range.currency)} <span className="text-xs font-normal text-muted-foreground">{tr('/year, known components only','/বছর, শুধু জানা খরচ')}</span></p>}
          {r.costs.map(c => <div key={c.component} className="text-xs"><p>{c.label[locale]} · {money(c.min,c.currency)}{c.max !== c.min && ' – ' + money(c.max,c.currency)} {tr('/year','/বছর')}</p>{c.source?.url && <a className="underline text-muted-foreground" href={c.source.url} target="_blank" rel="noreferrer">{c.source.name} · {c.date}</a>}</div>)}
          <p className="text-xs text-muted-foreground">{tr('Planning estimates/examples, not a fee quote; travel, visa, insurance, deposits and missing expenses are not included. Scholarships are never deducted before award.','এগুলো প্রাথমিক হিসাব/উদাহরণ, ফি-এর নিশ্চয়তা নয়; যাতায়াত, ভিসা, বিমা, ডিপোজিট ও অজানা খরচ অন্তর্ভুক্ত নয়। স্কলারশিপ নিশ্চিত হওয়ার আগে বাদ দেওয়া হয়নি।')}</p>
        </div>
        {r.funds.length > 0 && <div className="space-y-1"><h3 className="font-medium text-sm">{tr('Separate proof-of-funds information','আলাদা অর্থের প্রমাণ সম্পর্কিত তথ্য')}</h3>{r.funds.slice(0,2).map(f => <div key={f.id} className="text-xs"><p>{f.label[locale]} · {f.value[locale]}</p><a href={f.source.url} target="_blank" rel="noreferrer" className="underline text-muted-foreground">{f.source.name} · {r.guide.checkedAt}</a></div>)}<p className="text-xs text-muted-foreground">{tr('Not added to the cost estimate. Recheck official visa requirements.','খরচের মোট হিসাবের সঙ্গে যোগ করা হয়নি। অফিসিয়াল ভিসার শর্ত পুনরায় যাচাই করুন।')}</p></div>}
        <div className="space-y-2"><h3 className="font-medium text-sm">{tr('Scholarships to investigate','স্কলারশিপ খুঁজে দেখুন')}</h3>{r.scholarships.length ? r.scholarships.slice(0,2).map(s => <a key={s.id} className="flex items-center gap-2 text-sm text-brand underline underline-offset-2" href={s.officialUrl} target="_blank" rel="noreferrer">{s.name}<ExternalLink className="size-3 shrink-0" /></a>) : <p className="text-sm text-muted-foreground">{tr('No current degree-linked record in MINO. This does not mean no scholarships exist.','MINO-তে এই ডিগ্রির জন্য বর্তমান রেকর্ড নেই। এর অর্থ স্কলারশিপ নেই এমন নয়।')}</p>}</div>
        <div className="space-y-2"><h3 className="font-medium text-sm">{tr('Academic pathway','শিক্ষাগত পথ')}</h3>{r.matchingPrograms.length ? r.matchingPrograms.slice(0,2).map(p => <p key={p.program.id} className="text-sm">{p.program.title} · <a href={p.university.officialUrl} target="_blank" rel="noreferrer" className="underline">{p.university.name}</a> <span className="text-xs text-muted-foreground">{tr('(check entry requirements)','(ভর্তির যোগ্যতা যাচাই করুন)')}</span></p>) : <p className="text-sm text-muted-foreground">{tr('No reviewed program with matching subject and known language/IELTS checks. Check university requirements before choosing.','পছন্দের বিষয় ও জানা ভাষা/IELTS শর্ত মিলিয়ে যাচাই করা প্রোগ্রাম পাওয়া যায়নি। বিশ্ববিদ্যালয়ের শর্ত দেখুন।')}</p>}</div>
        {r.postStudy?.value && <div className="text-sm"><strong>{tr('Post-study option','পড়াশোনার পরের সুযোগ')}</strong><p>{r.postStudy.value.text[locale]}</p>{r.postStudy.source?.url && <a href={r.postStudy.source.url} target="_blank" rel="noreferrer" className="text-xs underline">{r.postStudy.source.name} · {r.guide.checkedAt}</a>}</div>}
        <div className="flex flex-wrap gap-2"><Button asChild size="sm"><Link href={countryHref(r.country.code)}>{tr('Read country guide','দেশের গাইড')}<ArrowRight /></Link></Button><Button asChild variant="outline" size="sm"><Link href={`/abroad/universities?country=${r.country.code.toLowerCase()}`}>{tr('Find universities','বিশ্ববিদ্যালয় খুঁজুন')}</Link></Button><Button asChild variant="outline" size="sm"><Link href={`/abroad/countries/${r.country.code.toLowerCase()}/roadmap`}>{tr('Application roadmap','আবেদনের রোডম্যাপ')}</Link></Button></div>
      </Panel>)}
      {report.results.length > 3 && <Button variant="outline" className="w-full" onClick={() => setShowAll(v => !v)}>{showAll ? tr('Show top three','প্রথম তিনটি দেখুন') : tr('See other research options','অন্যান্য সম্ভাবনা দেখুন') + ` (${report.results.length - 3})`}</Button>}
      {!!report.missingGuides.length && <p className="text-sm text-muted-foreground">{tr('Not enough guide data for: ','পর্যাপ্ত গাইড নেই: ')}{report.missingGuides.map(c => c.name).join(', ')}</p>}
      <Panel className="space-y-3"><h2 className="font-semibold">{tr('Your next steps','আপনার পরবর্তী কাজ')}</h2><ol className="list-decimal pl-5 text-sm space-y-2"><li>{tr('Confirm the degree and subject on university websites. Verify your transcript and grades with admissions.','বিশ্ববিদ্যালয়ের ওয়েবসাইটে ডিগ্রি ও বিষয় নিশ্চিত করুন। ট্রান্সক্রিপ্ট ও ফলাফল ভর্তি অফিসে যাচাই করুন।')}</li><li>{submitted.student?.english?.ielts === undefined ? tr('Check English test requirements; set an IELTS preparation target.','ইংরেজি পরীক্ষার শর্ত দেখে IELTS প্রস্তুতির লক্ষ্য ঠিক করুন।') : tr('Confirm the actual IELTS overall and component requirements.','প্রকৃত IELTS overall ও component-এর শর্ত যাচাই করুন।')}</li><li>{tr('Confirm a full first-year budget, funding decision and application dates before paying.','টাকা দেওয়ার আগে প্রথম বছরের পূর্ণ বাজেট, ফান্ডিং ও আবেদনের তারিখ যাচাই করুন।')}</li></ol><div className="flex flex-wrap gap-2"><Button asChild variant="outline" size="sm"><Link href="/abroad/documents">{tr('Prepare documents','ডকুমেন্ট প্রস্তুতি')}</Link></Button><Button asChild variant="outline" size="sm"><Link href="/abroad/deadlines">{tr('Track deadlines','ডেডলাইন')}</Link></Button><Button asChild variant="outline" size="sm"><Link href="/mino?ask=abroad"><Sparkles />{tr('Ask MINO','MINO-কে জিজ্ঞেস করুন')}</Link></Button></div></Panel>
      <p className="text-xs text-muted-foreground">{tr('Currency conversions are approximate using a dated reference, not live bank rates. Rates older than 30 days are not used for comparisons.','মুদ্রা রূপান্তর আনুমানিক, লাইভ ব্যাংক রেট নয়। ৩০ দিনের পুরনো রেট তুলনায় ব্যবহৃত হয় না।')} <a href={ADVISER_FX.source} target="_blank" rel="noreferrer" className="underline">{ADVISER_FX.asOf} · Currsy</a>. {tr('No admission, scholarship or visa is guaranteed.','ভর্তি, স্কলারশিপ বা ভিসার নিশ্চয়তা নেই।')}</p>
    </div>;
  }
  return <Panel className="space-y-6">
    <div className="flex gap-2 items-center" aria-label={tr('Question progress','প্রশ্নের অগ্রগতি')}>{[0,1,2].map(i => <div key={i} className={cn('h-2 flex-1 rounded-full', i <= step ? 'bg-brand' : 'bg-muted')} />)}<span className="text-xs tabular-nums">{step+1}/3</span></div>
    {step === 0 && <div className="space-y-5">
      <h2 className="text-xl font-semibold">{tr('Tell us about your studies','আপনার পড়াশোনা সম্পর্কে বলুন')}</h2>
      <div className="space-y-2">{label('Which degree are you applying for?','কোন ডিগ্রির জন্য আবেদন করবেন?')}<div className="grid grid-cols-1 sm:grid-cols-3 gap-2">{degrees.map(d => <div key={d[0]}>{opt(draft.degreeLevel === d[0], () => setDraft(p => ({...p, degreeLevel: d[0] as DegreeLevel})), d[locale === 'bn' ? 2 : 1])}</div>)}</div></div>
      <label className="block space-y-2">{label('Desired subject (optional)','পছন্দের বিষয় (ঐচ্ছিক)')}<Input maxLength={80} value={draft.subject ?? ''} onChange={e => setDraft(p => ({...p, subject:e.target.value}))} placeholder="e.g. Computer Science" /></label>
      <label className="block space-y-2">{label('Latest education level (optional)','সর্বশেষ শিক্ষাগত যোগ্যতা (ঐচ্ছিক)')}<select className={fieldClass} value={education} onChange={e => setDraft(p => ({...p, student:{...p.student, education:{...p.student?.education, level:(e.target.value || undefined) as EducationLevel | undefined}}}))}><option value="">{tr('Not provided','উল্লেখ করিনি')}</option>{['ssc','hsc','diploma','bachelors','masters','phd','other'].map(v => <option key={v} value={v}>{v.toUpperCase()}</option>)}</select></label>
      <div className="grid gap-3 sm:grid-cols-2"><label className="space-y-2">{label('Result (optional)','ফলাফল (ঐচ্ছিক)')}<div className="flex gap-2"><Input type="number" min="0" max={maximum} step="0.01" value={grade} onChange={e => setGrade(e.target.value)} aria-invalid={!gradeValid} /><select aria-label={tr('Grade scale','গ্রেড স্কেল')} className={fieldClass+' max-w-28'} value={scale} onChange={e => setScale(e.target.value as GradeScale)}><option value="cgpa-5">GPA / 5</option><option value="cgpa-4">CGPA / 4</option><option value="percentage">%</option><option value="other">Other</option></select></div></label><label className="space-y-2">{label('Official IELTS overall (optional)','অফিশিয়াল IELTS overall (ঐচ্ছিক)')}<Input type="number" min={0} max={9} step={0.5} value={ielts} onChange={e => setIelts(e.target.value)} placeholder={tr('Not taken yet','এখনও দিইনি')} aria-invalid={!ieltsValid}/></label></div>
      <label className="block space-y-2">{label('Target intake (optional)','পরিকল্পিত ইনটেক (ঐচ্ছিক)')}<Input type="month" value={draft.targetIntake ? draft.targetIntake.year + '-' + String(draft.targetIntake.month).padStart(2,'0') : ''} onChange={e => {const [y,m] = e.target.value.split('-').map(Number); setDraft(p => ({...p,targetIntake:y && m ? {year:y,month:m}:undefined}));}} /></label>
      <label className="block space-y-2">{label('Preferred teaching language','পড়াশোনার পছন্দের ভাষা')}<select className={fieldClass} value={studyLanguage} onChange={e => setDraft(p => ({...p, student:{...p.student, preferences:{...p.student?.preferences, studyLanguage:e.target.value as StudyLanguagePreference}}}))}><option value="either">{tr('Either','যেকোনো')}</option><option value="en">{tr('English','ইংরেজি')}</option><option value="local">{tr('Local language','স্থানীয় ভাষা')}</option></select></label>
    </div>}
    {step === 1 && <div className="space-y-5"><h2 className="text-xl font-semibold">{tr('What can you afford?','আপনার বাজেট কত?')}</h2><label className="block space-y-2">{label('Total available for the first year (optional)','প্রথম বছরের মোট বাজেট (ঐচ্ছিক)')}<div className="flex gap-2"><select className={fieldClass+' max-w-28'} aria-label={tr('Currency','মুদ্রা')} value={currency} onChange={e => setCurrency(e.target.value)}>{[...new Set([currency,'BDT','USD','EUR','GBP','CAD','AUD','KRW','JPY'])].map(c => <option key={c}>{c}</option>)}</select><Input type="number" min="1" value={budget} onChange={e => setBudget(e.target.value)} placeholder="1000000" aria-invalid={!budgetValid}/></div></label><p className="text-xs text-muted-foreground">{tr('Include tuition, living and other costs. We will show exactly which parts are known.','টিউশন, থাকা-খাওয়া ও অন্যান্য খরচ ধরুন। কোন খরচ জানা আছে তা আলাদা দেখানো হবে।')}</p>{currency === 'BDT' && <div className="flex flex-wrap gap-2">{[500000,1000000,1500000,2000000,3000000].map(n => <div key={n}>{opt(Number(budget) === n, () => setBudget(String(n)), tr(n/100000+' lakh',n/100000+' লাখ'))}</div>)}</div>}<div className="space-y-2">{label('How do you plan to fund your studies?','পড়ার খরচ কীভাবে বহন করবেন?')}<div className="grid gap-2">{([['self','Self / family funded','নিজের বা পরিবারের খরচে'],['scholarship','Scholarship is essential','স্কলারশিপ প্রয়োজন'],['either','Open to both','দুটিই সম্ভব']] as const).map(f => <div key={f[0]}>{opt(opts.funding === f[0], () => setOpts(p => ({...p,funding:f[0]})),f[locale === 'bn' ? 2:1])}</div>)}</div></div></div>}
    {step === 2 && <div className="space-y-5"><h2 className="text-xl font-semibold">{tr('What matters most to you?','আপনার জন্য কোনটি সবচেয়ে গুরুত্বপূর্ণ?')}</h2><div className="grid sm:grid-cols-2 gap-2">{goals.map(g => <div key={g[0]}>{opt(opts.goal === g[0], () => setOpts(p => ({...p,goal:g[0] as AdviserGoal})),g[locale === 'bn' ? 2:1])}</div>)}</div><div className="space-y-2">{label('Regions (leave empty for anywhere)','অঞ্চল (খালি রাখলে সব)')}<div className="flex flex-wrap gap-2">{regions.map(r => <div key={r}>{opt(opts.regions.includes(r), () => setOpts(p => ({...p,regions:toggle(p.regions,r as Country['region'])})),r)}</div>)}</div></div><div className="space-y-2">{label('Specific countries (optional; only these will be considered)','নির্দিষ্ট দেশ (ঐচ্ছিক; নির্বাচিত দেশই বিবেচিত হবে)')}<Input value={search} onChange={e => setSearch(e.target.value)} placeholder={tr('Search countries','দেশ খুঁজুন')}/><div className="flex flex-wrap gap-2 max-h-48 overflow-auto rounded-xl border p-2">{COUNTRIES.filter(c => (!opts.regions.length || opts.regions.includes(c.region) || opts.countries.includes(c.code)) && (c.name.toLowerCase().includes(search.toLowerCase()) || opts.countries.includes(c.code))).map(c => <div key={c.code}>{opt(opts.countries.includes(c.code), () => setOpts(p => ({...p,countries:toggle(p.countries,c.code)})),c.flag+' '+c.name)}</div>)}</div>{opts.countries.length > 0 && <button className="text-sm underline" onClick={() => setOpts(p => ({...p,countries:[]}))}>{tr('Clear selected countries','নির্বাচিত দেশ মুছুন')} ({opts.countries.length})</button>}</div></div>}
    <div className="flex items-center justify-between gap-2 border-t pt-4"><Button variant="ghost" disabled={step === 0} onClick={() => setStep(s => s-1)}><ArrowLeft />{tr('Back','পেছনে')}</Button><Button disabled={!valid} onClick={() => step < 2 ? setStep(s => s+1) : submit()}>{step === 2 ? tr('Find my destinations','আমার জন্য দেশ খুঁজুন') : tr('Continue','পরবর্তী')}<ArrowRight /></Button></div>
  </Panel>;
}
