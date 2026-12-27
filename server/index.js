#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const server = new Server({name:'content-hook-engine',version:'1.0.0'},{capabilities:{tools:{}}});
const txt = (s) => ({content:[{type:'text',text:s}]});
const clean = (s='') => String(s).trim();
const list = (s) => clean(s).split(/[.!?\n]+/).map(x=>x.trim()).filter(Boolean);
const scoreHook = (hook) => {
  const s=hook.toLowerCase();
  const sentences=list(hook);
  const checks=[
    /\b(video|guide|mistake|way|how|why|story|secret|problem|topic|about)\b/.test(s),
    /\b(you|your|save|avoid|stop|want|need|struggle|problem|benefit|better)\b/.test(s),
    /\b(but|however|yet|although|instead|except|turns out)\b/.test(s),
    /\b(actually|really|not|isn't|aren't|rather|instead|because)\b/.test(s),
    sentences.length>=2 && sentences.length<=5,
    hook.length<=360,
    /\b(first|here's|one|step|tip|example|because|the reason)\b/.test(s),
    !/\b(guaranteed viral|100% viral|secret hack|you won't believe)\b/.test(s)
  ];
  return checks.reduce((a,b)=>a+(b?2:0),0);
};

const tools = [
 {name:'generate_hooks',description:'Generate three original hook directions using Context Lean-In, Scroll-Stop Interjection, and Contrarian Snapback. Uses only supplied facts; returns drafts for an agent to refine.',inputSchema:{type:'object',properties:{topic:{type:'string',description:'Video topic'},audience:{type:'string'},benefit:{type:'string',description:'Desired audience outcome'},pain_point:{type:'string'},common_belief:{type:'string',description:'A real common assumption to challenge'},truthful_twist:{type:'string',description:'Verified alternative angle or fact'},platform:{type:'string'},language:{type:'string'},tone:{type:'string'}},required:['topic'] }},
 {name:'analyze_hook',description:'Audit a hook against the transcript-derived 8-point, 16-point diagnostic rubric and return concrete revision guidance.',inputSchema:{type:'object',properties:{hook:{type:'string'},topic:{type:'string'},audience:{type:'string'},payoff:{type:'string'}},required:['hook']}},
 {name:'visual_hook_ideas',description:'Create opening-shot, 3–5-word overlay, and motion concepts aligned to a spoken hook.',inputSchema:{type:'object',properties:{topic:{type:'string'},hook:{type:'string'},available_footage:{type:'string'},style:{type:'string'}},required:['topic']}},
 {name:'script_blueprint',description:'Create a retention-aware video script outline that front-loads value and pays off the hook.',inputSchema:{type:'object',properties:{topic:{type:'string'},hook:{type:'string'},audience:{type:'string'},platform:{type:'string'},duration_seconds:{type:'number'},key_points:{type:'array',items:{type:'string'}},call_to_action:{type:'string'},language:{type:'string'}},required:['topic']}},
 {name:'adapt_for_platform',description:'Adapt a supplied hook for a target platform while preserving its promise and truthful payoff.',inputSchema:{type:'object',properties:{hook:{type:'string'},platform:{type:'string'},audience:{type:'string'},topic:{type:'string'},language:{type:'string'}},required:['hook','platform']}},
 {name:'retention_audit',description:'Review an opening or script for delayed value, broken curiosity loops, weak transitions, and unfulfilled promises.',inputSchema:{type:'object',properties:{script:{type:'string'},platform:{type:'string'},promised_payoff:{type:'string'}},required:['script']}}
];
server.setRequestHandler(ListToolsRequestSchema, async()=>({tools}));
server.setRequestHandler(CallToolRequestSchema, async(req)=>{
 const {name,arguments: a={}}=req.params;
 switch(name){
  case 'generate_hooks': {
   const topic=clean(a.topic), audience=clean(a.audience)||'the intended viewer', benefit=clean(a.benefit), pain=clean(a.pain_point), belief=clean(a.common_belief), twist=clean(a.truthful_twist), lang=clean(a.language)||'the requested language';
   const relevance=benefit?`If you want ${benefit}, this is about ${topic}.`:pain?`Struggling with ${pain}? Let's talk about ${topic}.`:`If ${topic} matters to you, start here.`;
   const pivot=belief?`But the usual belief that ${belief} may miss the real issue.`:'But the obvious answer may not be the most useful one.';
   const snap=twist?`The more important angle is ${twist}.`:'The useful shift is to examine what actually drives the result—then test it against the evidence.';
   const options=[
    {angle:'Benefit-led',hook:`${relevance} ${pivot} ${snap}`},
    {angle:'Pain-point-led',hook:`${pain?`If ${pain} is costing you time or effort,`:`If you care about ${topic},`} pay attention. But the common explanation may be incomplete. ${twist||'There is a more useful angle worth checking.'}`},
    {angle:'Curiosity-led',hook:`${topic}: here's the part people often overlook. But it isn't the obvious detail. ${twist||'The key is understanding the less-discussed factor behind it.'}`}
   ];
   return txt(JSON.stringify({platform:a.platform||'unspecified',audience,language:lang,options:options.map(o=>({...o,steps:{context_lean_in:'Names the topic and establishes relevance.',scroll_stop_interjection:'Uses a contrast pivot.',contrarian_snapback:'Redirects to the supplied twist; verify it and pay it off.'},visual_overlay:'3–5 words summarizing the topic',first_value_beat:'Give one concrete, verified takeaway immediately after the hook.',checks:['Replace generic wording with audience-specific detail.','Verify every factual claim.','Ensure the script delivers the promised twist.']})),note:'Draft templates, not performance guarantees. The MCP tool does not independently verify facts.'},null,2));
  }
  case 'analyze_hook': {
   const h=clean(a.hook), lines=list(h); const dimensions=[
    ['Topic clarity',/\b(how|why|what|about|guide|mistake|video|topic|[A-Z][a-z]+)\b/i.test(h)],
    ['Audience relevance',/\b(you|your|want|need|problem|save|avoid|better)\b/i.test(h)],
    ['Scroll-stop contrast',/\b(but|however|yet|although|instead|turns out)\b/i.test(h)],
    ['Contrarian snapback / curiosity',/\b(actually|instead|not|because|real|overlooked|less)\b/i.test(h)],
    ['Truthfulness / payoff',Boolean(clean(a.payoff))],
    ['Visual hook readiness',h.length>0],
    ['Speed to value',lines.length<=4 && h.length<260],
    ['Staccato clarity',lines.length>=2 && lines.every(x=>x.split(/\s+/).length<=22)]
   ];
   const score=dimensions.reduce((n,d)=>n+(d[1]?2:0),0);
   return txt(JSON.stringify({score_out_of_16:score,dimensions:dimensions.map(([name,ok])=>({name,score:ok?2:0})),weakest:dimensions.filter(d=>!d[1]).map(d=>d[0]),revision_guidance:['Name the subject and intended viewer immediately.','Add a meaningful contrast pivot.','Redirect to a specific, defensible angle.','Show a 3–5-word visual overlay and first shot.','Deliver a useful point early and fulfill the promise.'],caveat:'Heuristic diagnostic only; it does not predict views or retention.'},null,2));
  }
  case 'visual_hook_ideas': {
   const topic=clean(a.topic), h=clean(a.hook); const words=topic.split(/\s+/).slice(0,5).join(' ');
   return txt(JSON.stringify({topic,concepts:[{overlay:words,shot:`Open on the clearest real-world visual that proves the topic: ${topic}.`,motion:'Use one controlled push-in, reveal, or object movement; keep the subject readable.',sync:'Show the visual as the Context Lean-In is spoken.'},{overlay:'THE PART YOU MISS',shot:'Begin with a familiar view, then reveal the less-obvious detail tied to the hook.',motion:'Use a simple before/after or foreground-to-background reveal.',sync:'Time the reveal to the contrast pivot.'},{overlay:'LOOK CLOSER',shot:'Use a close-up, annotated crop, or demonstrative action that makes the claim tangible.',motion:'One purposeful movement; avoid competing animations.',sync:'Use at the snapback, only if the footage supports the claim.'}],spoken_hook:h||'Add the final spoken hook here.',note:'Overlays are concepts; tailor wording to the actual footage and keep text legible.'},null,2));
  }
  case 'script_blueprint': {
   const dur=Number(a.duration_seconds)||60, points=Array.isArray(a.key_points)?a.key_points:[];
   return txt(JSON.stringify({topic:a.topic,platform:a.platform||'unspecified',target_duration_seconds:dur,beats:[{time:'0–4s',purpose:'Context Lean-In + Scroll-Stop Interjection + Contrarian Snapback',instruction:a.hook||'Write the three-step curiosity-loop hook.'},{time:'Next 5–10%',purpose:'Immediate value',instruction:'Deliver one concrete, useful, verified takeaway; do not stall.'},{time:'Middle',purpose:'Value loop',instruction:'Alternate concise context with useful examples, proof, demonstrations, or steps. Open only loops you will close.'},{time:'Final 10–15%',purpose:'Payoff',instruction:'Resolve the hook promise clearly; summarize the useful insight.'},{time:'End',purpose:'Call to action',instruction:a.call_to_action||'Use one relevant, low-friction CTA only if appropriate.'}],key_points:points,production_notes:['Use 3–5-word visual overlay near the opening.','Use enough motion to hold attention without obscuring meaning.','Keep opening sentences short; vary rhythm later.','Do not invent stats, proof, or testimonials.'],language:a.language||'match user request'},null,2));
  }
  case 'adapt_for_platform': {
   const p=clean(a.platform).toLowerCase(); let advice='Preserve the three-step structure, make the context explicit, and deliver early value.';
   if(/short|reel|tiktok|vertical/.test(p)) advice='Use a very compact 1–3 sentence opening, immediate visual proof, a 3–5-word overlay, and a useful first beat almost immediately.';
   else if(/youtube|long/.test(p)) advice='Allow enough context to qualify the intended viewer, but establish the central curiosity gap quickly and deliver a concrete early payoff before expanding.';
   else if(/linkedin/.test(p)) advice='Lead with a professional problem or outcome, use a credible counterpoint, and prioritize specific evidence over sensational phrasing.';
   return txt(JSON.stringify({original_hook:a.hook,target_platform:a.platform,adaptation_guidance:advice,required_checks:['Keep the factual promise unchanged.','Do not claim platform algorithm guarantees.','Make visual and spoken openings reinforce each other.','Ensure the body resolves the curiosity loop.'],instruction:'Rewrite the hook using these constraints; preserve the creator voice.'},null,2));
  }
  case 'retention_audit': {
   const s=clean(a.script), paras=s.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean), first=paras[0]||s.slice(0,400);
   const flags=[];
   if(first.length>500) flags.push('Opening may take too long to establish the topic; compress it.');
   if(!/\b(but|however|yet|instead|although|turns out)\b/i.test(first)) flags.push('No clear scroll-stop contrast is visible in the opening.');
   if(!/\b(you|your|want|need|problem|benefit|save|avoid)\b/i.test(first)) flags.push('Audience relevance or common ground may be weak.');
   if(!/\b(here|first|because|example|step|tip|means|so)\b/i.test(s.slice(0,Math.min(s.length,1200)))) flags.push('No obvious early value beat detected; move a useful takeaway forward.');
   if(clean(a.promised_payoff) && !s.toLowerCase().includes(clean(a.promised_payoff).toLowerCase().slice(0,24))) flags.push('The stated payoff is not clearly echoed in the script; verify it is resolved, even if phrased differently.');
   return txt(JSON.stringify({opening_excerpt:first.slice(0,500),paragraph_count:paras.length,flags:flags.length?flags:['No obvious structural warning detected by this lightweight scan.'],review_questions:['Does each line make the next line worth hearing?','Is the first useful insight delivered early?','Are open curiosity loops closed?','Does the final content fulfill the opening promise?'],limitation:'Automated text heuristics cannot assess actual video footage, delivery, audience fit, or real retention analytics.'},null,2));
  }
  default: return txt(`Unknown tool: ${name}`);
 }
});
const transport=new StdioServerTransport();
await server.connect(transport);
