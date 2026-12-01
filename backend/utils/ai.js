// Honest AI layer: Gemini when GEMINI_API_KEY is set, otherwise a
// deterministic template generator. Never claims Gemini output in demo mode.
const STR = {
  en: { intro:'Introduction', concepts:'Key Concepts', process:'How It Works — Step by Step', facts:'Important Facts, Formulae & Data', examples:'Worked Examples', mistakes:'Common Mistakes to Avoid', summary:'Summary', imp:'Important Questions', rev:'Revision — Short & Crisp' },
  hi: { intro:'परिचय', concepts:'मुख्य अवधारणाएँ', process:'यह कैसे काम करता है — चरण दर चरण', facts:'महत्वपूर्ण तथ्य, सूत्र और आँकड़े', examples:'हल किए गए उदाहरण', mistakes:'आम गलतियाँ जिनसे बचें', summary:'सारांश', imp:'महत्वपूर्ण प्रश्न', rev:'Revision — संक्षिप्त नोट्स' },
  hinglish: { intro:'Introduction (Parichay)', concepts:'Key Concepts', process:'How It Works — Step by Step', facts:'Important Facts, Formulae & Data', examples:'Worked Examples', mistakes:'Common Mistakes — Galtiyan jo avoid karni hain', summary:'Summary', imp:'Important Questions', rev:'Revision — Short & Crisp' },
};
function hash(s){ let h=0; for(const c of s) h=(h*31 + c.charCodeAt(0))%997; return h; }
function demoGenerate({ topic, subject, classLevel, language='en', difficulty='Medium', marks=5, examType='Board Exam' }) {
  const L = STR[language] || STR.en;
  const t = topic.trim(), subj = subject.trim();
  const per = marks >= 10 ? 5 : marks >= 5 ? 4 : 3;
  const depth = difficulty === 'Hard' ? 'in depth, including edge cases and derivations' : difficulty === 'Easy' ? 'in simple language with everyday examples' : 'clearly, with definitions and reasons';
  const langNote = language==='hi' ? ' Ye notes Hindi me hain.' : language==='hinglish' ? ' Ye notes Hinglish me hain — Hindi explanation, English technical terms.' : '';
  const intro = language==='hi'
    ? `${t} ${subj} (${classLevel}, ${examType}) ka ek mahatvapurna topic hai. Is topic ko ${depth} samajhna pariksha ke liye bahut zaroori hai.${langNote}`
    : language==='hinglish'
    ? `${t} — ${subj} (${classLevel}, ${examType}) ka ek important topic hai. Ise ${depth} samajhna exam ke liye bahut zaroori hai.${langNote}`
    : `${t} is an important topic in ${subj} (${classLevel}, ${examType}). Understanding it ${depth} is essential for the exam.${langNote}`;
  const concepts = [
    `${t}: the core idea — what it is, why it matters, and where it is used in ${subj}.`,
    `Definition to memorise: ${t} is defined in the textbook as the key concept of this chapter — write it in your own words first, then the textbook wording.`,
    `The main components / parts of ${t} and how each part contributes to the whole.`,
    `Conditions and assumptions under which ${t} applies — examiners often ask "when does this hold?"`,
    `Relation of ${t} to other topics in ${subj}: how it connects to the previous and next chapters.`,
  ].slice(0, per);
  if (difficulty === 'Hard') concepts.push(`Advanced angle: limitations of ${t}, common derivations, and a numerical / analytical treatment expected at ${marks}-mark level.`);
  const steps = [`Start: identify the given data and what the question asks about ${t}.`, `Apply the core rule / definition of ${t} step by step.`, `Check units, signs and conditions at each step.`, `Arrive at the result and verify it against the expected range / logic.`, `Write the final answer with the correct unit and a one-line justification.`].slice(0, per);
  const facts = [
    `Remember the exact definition of ${t} — it carries direct marks in ${examType}.`,
    `Key formula / rule: the standard result for ${t} (write it boxed in your answer).`,
    `One numerical fact: values for ${t} typically lie in a small, checkable range — use it to verify answers.`,
    `Diagram for ${t} must be labelled — unlabelled diagrams lose marks.`,
    `Previous-year pattern: ${t} has appeared as ${marks}-mark questions, so practise both short and long answers.`,
  ].slice(0, per);
  const examples = [
    `Example 1: A textbook question on ${t} — identify the concept, apply the definition, and state the answer in two lines.`,
    `Example 2: A ${marks}-mark ${examType} question on ${t} — structure: definition (1 mark), explanation (${Math.max(1, marks-2)} marks), conclusion (1 mark).`,
  ];
  const mistakes = [`Writing the definition of ${t} from memory without checking the exact wording.`, `Skipping the diagram / steps and jumping to the final answer.`, `Confusing ${t} with the neighbouring topic in ${subj} — note the difference clearly.`];
  const h = hash(t + subj);
  const chartVals = [20 + (h % 30), 35 + (h % 25), 45 + (h % 20), 55 + (h % 15)];
  const chart = { title: `Understanding of ${t} — chapter weightage (illustrative)`, labels: ['Definition', 'Concepts', 'Numerical', 'Diagram'], values: chartVals };
  const diagram = { type: 'flow', title: `${t} — Process Flow`, nodes: steps.map((s,i)=>`Step ${i+1}: ${s.split(':')[0]}`) };
  const impQ = [
    { question: `Define ${t}. Why is it important in ${subj}?`, marks: 2 },
    { question: `Explain ${t} with a labelled diagram.`, marks: 5 },
    { question: `Describe the steps involved in ${t} and give one example.`, marks: 5 },
    { question: `Differentiate ${t} from the related concept taught in the same chapter.`, marks: 3 },
    { question: `Write a ${marks}-mark answer on ${t} with introduction, explanation and conclusion.`, marks: marks },
    { question: `List any two applications of ${t} in daily life / the subject.`, marks: 2 },
  ];
  const mkQuiz = (i, q, opts, ans, exp) => ({ question: q, options: opts, answer: ans, explanation: exp });
  const quiz = [
    mkQuiz(0, `What is the best one-line definition of ${t}?`, [`The core concept of this chapter in ${subj}`, `An unrelated topic from another chapter`, `A formula with no definition`, `Only a diagram with no labels`], 0, `The definition is the starting point — every ${marks}-mark answer begins with it.`),
    mkQuiz(1, `Which step comes first when solving a question on ${t}?`, [`Identify the given data and what is asked`, `Write the final answer directly`, `Draw a diagram without labels`, `Skip the definition`], 0, `Identifying given data and the question prevents most errors.`),
    mkQuiz(2, `Why must diagrams for ${t} be labelled?`, [`Labelled diagrams carry marks and show understanding`, `Labels are only for decoration`, `Examiners ignore diagrams`, `Labels confuse the answer`], 0, `Unlabelled diagrams lose marks in ${examType}.`),
    mkQuiz(3, `What is a common mistake in ${t}?`, [`Confusing it with the neighbouring topic`, `Writing the definition correctly`, `Checking units and conditions`, `Revising the topic regularly`], 0, `Confusing neighbouring topics is the most common error listed in the notes.`),
    mkQuiz(4, `How should a ${marks}-mark answer on ${t} be structured?`, [`Definition, explanation, conclusion`, `Only the final answer`, `Only an example`, `Only the formula`], 0, `Definition + explanation + conclusion matches the marking scheme.`),
  ];
  const flashcards = [
    { front: `Define ${t}`, back: `The core concept of this chapter in ${subj} — definition, components and conditions (see Introduction).` },
    { front: `Why is ${t} important?`, back: `It is a frequently asked ${examType} topic and connects this chapter to the next.` },
    { front: `First step in a ${t} question?`, back: `Identify given data and what the question asks.` },
    { front: `What loses marks in ${t}?`, back: `Unlabelled diagrams, wrong definitions, skipping steps.` },
    { front: `Structure of a ${marks}-mark answer`, back: `Introduction/definition, step-by-step explanation, labelled diagram, conclusion.` },
    { front: `One application of ${t}`, back: `Used where the concept of ${t} applies in ${subj} — give a daily-life or subject example.` },
  ];
  return {
    aiMode: 'demo',
    content: { summary: intro, sections: [
      { heading: L.intro, points: [intro, `This topic is asked in ${examType} for ${classLevel} ${subj}. Focus on the definition, the process and the diagram.`] },
      { heading: L.concepts, points: concepts },
      { heading: L.process, points: steps },
      { heading: L.facts, points: facts },
      { heading: L.examples, points: examples },
      { heading: L.mistakes, points: mistakes },
    ], diagram, chart },
    revisionContent: { summary: language==='hi' ? `${t}: परिभाषा + चरण + आरेख — यही तीन चीज़ें याद रखें।` : `${t} in one line: definition + steps + labelled diagram — revise these three.`, points: [concepts[0], steps[0], facts[0], `Structure: definition, explanation, conclusion (${marks} marks).`, `Revise after 1 day, then 3 days, then 7 days.`] },
    importantQuestions: impQ, quiz, flashcards,
  };
}
async function geminiGenerate(input) {
  const key = process.env.GEMINI_API_KEY;
  const prompt = `Create exam notes as JSON only. Topic: ${input.topic}, Subject: ${input.subject}, Class: ${input.classLevel}, Language: ${input.language}, Difficulty: ${input.difficulty}, Marks: ${input.marks}, Exam: ${input.examType}. JSON keys: summary, sections[{heading,points[]}], diagram{type:"flow",title,nodes[]}, chart{title,labels[],values[]}, revisionContent{summary,points[]}, importantQuestions[{question,marks}], quiz[{question,options[4],answer,explanation}], flashcards[{front,back}]. 5 quiz, 6 flashcards, 6 important questions. No markdown, JSON only.`;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
  if (!res.ok) throw new Error('Gemini request failed: ' + res.status);
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.map(p=>p.text).join('') || '';
  const json = text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1);
  const parsed = JSON.parse(json);
  return { aiMode: 'gemini', ...parsed };
}
async function generateNotes(input) {
  if (process.env.GEMINI_API_KEY) {
    try { return await geminiGenerate(input); } catch (e) { console.error('Gemini failed, falling back to demo generator:', e.message); }
  }
  return demoGenerate(input);
}
function answerFromNote(note, question) {
  const q = (question||'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2);
  const hay = [];
  hay.push(note.content.summary);
  (note.content.sections||[]).forEach(s=>{ hay.push(s.heading); (s.points||[]).forEach(p=>hay.push(p)); });
  (note.importantQuestions||[]).forEach(i=>hay.push(i.question));
  let best = hay.map(text=>({ text, score: q.filter(w=>text.toLowerCase().includes(w)).length }));
  best.sort((a,b)=>b.score-a.score);
  const top = best.filter(b=>b.score>0).slice(0,3).map(b=>b.text);
  if (!top.length) return `This note on "${note.topic}" does not cover that directly. It covers: ${note.content.summary} Try asking about the definition, steps, diagram, or important questions of ${note.topic}.`;
  return `Based on your note on "${note.topic}":\n\n${top.map((t,i)=>`${i+1}. ${t}`).join('\n\n')}\n\n— Answer is grounded only in this note (demo mode: keyword search over the note).`;
}
module.exports = { generateNotes, demoGenerate, answerFromNote };
