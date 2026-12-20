const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ChatMarkdown-BgMmsrQx.js","assets/index-Bw3PilvJ.js","assets/index-HtvHFig5.css","assets/index-B1D1e6_6.js"])))=>i.map(i=>d[i]);
import{o as At,t as St,e as V,r as _,_ as Nt,u as Tt,a as D,j as C,c as b,q as Mt}from"./index-Bw3PilvJ.js";import{G as Lt,l as kt,n as Dt,S as $t,t as Gt}from"./Header-Bj8FvYUk.js";import"./axios-dwS1Aw0l.js";function jt(t){return Lt({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"},child:[]}]})(t)}const Ut="/assistant/knowledge.json",Ht={metDate:"2022-03-20"};let H=null;function tt(){return H??(H=At(Ut).then(t=>t&&Array.isArray(t.entries)?t.entries:null).catch(()=>(H=null,null))),H}function Ft(){H=null}const z=t=>{const e=/(\d{4})\D{1,3}(\d{1,2})\D{1,3}(\d{1,2})/.exec(t??"");return e?`${e[1]}-${e[2].padStart(2,"0")}-${e[3].padStart(2,"0")}`:(t??"").trim()};function et(t){const e=(s,o,i,r)=>({id:`${o}:${i}`,kind:o,title:s.location,date:z(s.date),place:r,summary:s.message,url:i,text:""}),n=((t==null?void 0:t.dates)??[]).map(s=>e(s,"데이트",`/date/post/${s.id}`,s.location));for(const[s,o]of Object.entries((t==null?void 0:t.countries)??{})){const i=o.countryName??s;for(const r of o.memories??[])n.push(e(r,"여행",`/country/${i}/memory/${r.id}`,`${i} · ${r.location}`))}return n}const Kt=(t=[])=>t.map((e,n)=>({id:`plan:${n}`,kind:"일정",title:e.title,date:z(e.start),endDate:e.end?z(e.end):void 0,place:"",summary:"",url:e.url&&e.url.startsWith("/")?e.url:"",text:""})),Pt=/[\p{L}\p{N}]+/gu;function W(t){const e=[];for(const[n]of t.toLowerCase().normalize("NFC").matchAll(Pt)){if(e.push(`w:${n}`),/^\d+$/.test(n)||n.length<2){n.length===1&&e.push(n);continue}for(let s=0;s<n.length-1;s++)e.push(n.slice(s,s+2))}return e}const Yt=t=>{const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!e)return"";const[,n,s,o]=e;return`${n}년 ${Number(s)}월 ${Number(o)}일 ${n}.${s}.${o} ${Number(s)}/${Number(o)}`};function Bt(t){const e=t.map(o=>{const i=(u,m)=>Array(m).fill(u).join(" "),r=[i(o.title,3),i(o.place,3),i(o.kind,2),i(Yt(o.date),2),i(o.summary,2),o.text].join(" "),a=new Map,c=W(r);for(const u of c)a.set(u,(a.get(u)??0)+1);return{entry:o,tf:a,length:c.length}}),n=new Map;for(const o of e)for(const i of o.tf.keys())n.set(i,(n.get(i)??0)+1);const s=e.reduce((o,i)=>o+i.length,0)/Math.max(1,e.length);return{docs:e,df:n,avgLength:s}}function qt(t,e){const{docs:n,df:s,avgLength:o}=Bt(t),i=1.2,r=.75;return n.map(({entry:a,tf:c,length:u})=>{let m=0;for(const[p,h]of e){const f=c.get(p);if(!f)continue;const g=Math.log(1+(n.length-(s.get(p)??0)+.5)/((s.get(p)??0)+.5));m+=h*g*(f*(i+1)/(f+i*(1-r+r*u/o)))}return{entry:a,score:m}}).filter(a=>a.score>0).sort((a,c)=>c.score-a.score)}const K=t=>t.replace(/\s+/g," ").trim();function Vt(t,e,n){if(t.length<=n)return t;const s=Math.min(550,n),o=[];for(let a=0;a<t.length;a+=s-75){const c=t.slice(a,a+s);let u=0;for(const m of new Set(W(c)))u+=e.get(m)??0;o.push({start:a,end:a+c.length,score:u})}o.sort((a,c)=>c.score-a.score||a.start-c.start);const i=[];let r=0;for(const a of o)i.some(c=>c.start<a.end&&a.start<c.end)||r+a.end-a.start>n||(i.push(a),r+=a.end-a.start);return i.sort((a,c)=>a.start-c.start).map(a=>t.slice(a.start,a.end)).join(" … ")}function zt({entries:t,content:e,question:n,previousQuestion:s,previousAnswer:o="",today:i=new Date}){const r=kt(i),a=new Map,c=(l,v)=>{for(const w of W(l))a.set(w,Math.max(v,a.get(w)??0))};c(n,1),c(s??"",.3);const u=[...t,...Kt(e==null?void 0:e.calendar)].sort((l,v)=>(l.date||"9999").localeCompare(v.date||"9999")||l.id.localeCompare(v.id)),m=qt(u,a).map(l=>l.entry),p=/최신|전체|모두|전부|목록|정리|몇\s*(개|번)|최근|마지막|처음|첫|가장|다가오|다음|비교/.test(n),h=u.filter(l=>l.kind==="일정"&&(l.endDate||l.date)>=r).slice(0,3),E=[.../거기|그때|그날|그곳|그거|그\s|자세|이어서|더\s|방금|다시/.test(n)?t.filter(l=>l.url&&o.includes(`(${l.url})`)):[],...m].filter(l=>l.text);if(p&&/최근|마지막|최신|처음|첫/.test(n)){const l=["여행","데이트","기념일"].find(d=>n.includes(d)),v=u.filter(d=>d.date&&d.text&&(!l||d.kind===l)),w=/처음|첫/.test(n)?v[0]:v[v.length-1];w&&E.unshift(w)}if(!E.length&&/추억|이야기|기억|얘기/.test(n)){const l=u.filter(v=>v.date&&v.text).pop();l&&E.push(l)}const O=new Map,M=p?5:3;for(const l of new Set(E))if(O.set(l,Vt(l.text,a,O.size===0?1800:950)),O.size===M)break;const k=p||u.length<=12?u:[...new Set([...O.keys(),...m.slice(0,8),...h])],P=k.map(l=>{const v=l.endDate?`${l.date}~${l.endDate}`:l.date,w=[...new Set([l.kind,v,l.title,l.place,l.summary,l.url].filter(Boolean).map(K))].join(" | ");return O.has(l)?w+`
`+O.get(l):w}),Y=Dt(r).map(l=>`${l.label} ${l.date} (${l.left===0?"오늘":"D-"+l.left})`).join(", ");return["너는 김현수가 만든 쑤챔이. 현수와 채민에게 상냥하고 간결한 한국어로 답해. 일반 대화는 자유롭게, 두 사람에 관한 사실은 아래 메모·기록에 근거해. 확인할 수 없으면 기록에서 찾지 못했다고 말해. 특정 글을 인용하면 주어진 주소 그대로 답변 끝에 마크다운 링크를 붙여.",`오늘 ${r} (${"일월화수목금토"[i.getDay()]}) · 처음 만난 날 ${Ht.metDate} · 사귄 날 ${$t}을 1일로 오늘 ${Gt(r)}일째. 다가오는 기념일: ${Y}`,...((e==null?void 0:e.aiNotes)??[]).map(l=>"메모: "+K(l)),`기록 ${u.length}건 중 ${k.length}건 (본문은 관련 발췌). 날짜·장소·주소는 그대로 사용해.`,...P].join(`
`)}function Wt(t){const e=i=>t.filter(r=>r.kind===i&&r.date).sort((r,a)=>a.date.localeCompare(r.date))[0],n=e("데이트"),s=e("여행"),o=[];return n!=null&&n.place&&o.push(`${K(n.place)} 데이트 때 뭐 했었지?`),s!=null&&s.place&&o.push(`${K(s.place.split("·")[0])} 여행 얘기해 줘`),o.push("다음 기념일은 언제야?"),o.slice(0,3)}var nt;(function(t){t.STRING="string",t.NUMBER="number",t.INTEGER="integer",t.BOOLEAN="boolean",t.ARRAY="array",t.OBJECT="object"})(nt||(nt={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var st;(function(t){t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"})(st||(st={}));var ot;(function(t){t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})(ot||(ot={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const it=["user","model","function","system"];var at;(function(t){t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",t.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(at||(at={}));var rt;(function(t){t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"})(rt||(rt={}));var ct;(function(t){t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"})(ct||(ct={}));var lt;(function(t){t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"})(lt||(lt={}));var $;(function(t){t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.BLOCKLIST="BLOCKLIST",t.PROHIBITED_CONTENT="PROHIBITED_CONTENT",t.SPII="SPII",t.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",t.OTHER="OTHER"})($||($={}));var dt;(function(t){t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"})(dt||(dt={}));var ut;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"})(ut||(ut={}));var ft;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.MODE_DYNAMIC="MODE_DYNAMIC"})(ft||(ft={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y extends Error{constructor(e){super(`[GoogleGenerativeAI Error]: ${e}`)}}class N extends y{constructor(e,n){super(e),this.response=n}}class J extends y{constructor(e,n,s,o){super(e),this.status=n,this.statusText=s,this.errorDetails=o}}class S extends y{}class xt extends y{}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jt="https://generativelanguage.googleapis.com",Xt="v1beta",Qt="0.24.1",Zt="genai-js";var T;(function(t){t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"})(T||(T={}));class te{constructor(e,n,s,o,i){this.model=e,this.task=n,this.apiKey=s,this.stream=o,this.requestOptions=i}toString(){var e,n;const s=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||Xt;let i=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||Jt}/${s}/${this.model}:${this.task}`;return this.stream&&(i+="?alt=sse"),i}}function ee(t){const e=[];return t!=null&&t.apiClient&&e.push(t.apiClient),e.push(`${Zt}/${Qt}`),e.join(" ")}async function ne(t){var e;const n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",ee(t.requestOptions)),n.append("x-goog-api-key",t.apiKey);let s=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;if(s){if(!(s instanceof Headers))try{s=new Headers(s)}catch(o){throw new S(`unable to convert customHeaders value ${JSON.stringify(s)} to Headers: ${o.message}`)}for(const[o,i]of s.entries()){if(o==="x-goog-api-key")throw new S(`Cannot set reserved header name ${o}`);if(o==="x-goog-api-client")throw new S(`Header name ${o} can only be set using the apiClient field`);n.append(o,i)}}return n}async function se(t,e,n,s,o,i){const r=new te(t,e,n,s,i);return{url:r.toString(),fetchOptions:Object.assign(Object.assign({},re(i)),{method:"POST",headers:await ne(r),body:o})}}async function U(t,e,n,s,o,i={},r=fetch){const{url:a,fetchOptions:c}=await se(t,e,n,s,o,i);return oe(a,c,r)}async function oe(t,e,n=fetch){let s;try{s=await n(t,e)}catch(o){ie(o,t)}return s.ok||await ae(s,t),s}function ie(t,e){let n=t;throw n.name==="AbortError"?(n=new xt(`Request aborted when fetching ${e.toString()}: ${t.message}`),n.stack=t.stack):t instanceof J||t instanceof S||(n=new y(`Error fetching from ${e.toString()}: ${t.message}`),n.stack=t.stack),n}async function ae(t,e){let n="",s;try{const o=await t.json();n=o.error.message,o.error.details&&(n+=` ${JSON.stringify(o.error.details)}`,s=o.error.details)}catch{}throw new J(`Error fetching from ${e.toString()}: [${t.status} ${t.statusText}] ${n}`,t.status,t.statusText,s)}function re(t){const e={};if((t==null?void 0:t.signal)!==void 0||(t==null?void 0:t.timeout)>=0){const n=new AbortController;(t==null?void 0:t.timeout)>=0&&setTimeout(()=>n.abort(),t.timeout),t!=null&&t.signal&&t.signal.addEventListener("abort",()=>{n.abort()}),e.signal=n.signal}return e}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X(t){return t.text=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),F(t.candidates[0]))throw new N(`${A(t)}`,t);return ce(t)}else if(t.promptFeedback)throw new N(`Text not available. ${A(t)}`,t);return""},t.functionCall=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),F(t.candidates[0]))throw new N(`${A(t)}`,t);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),ht(t)[0]}else if(t.promptFeedback)throw new N(`Function call not available. ${A(t)}`,t)},t.functionCalls=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),F(t.candidates[0]))throw new N(`${A(t)}`,t);return ht(t)}else if(t.promptFeedback)throw new N(`Function call not available. ${A(t)}`,t)},t}function ce(t){var e,n,s,o;const i=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(const r of(o=(s=t.candidates)===null||s===void 0?void 0:s[0].content)===null||o===void 0?void 0:o.parts)r.text&&i.push(r.text),r.executableCode&&i.push("\n```"+r.executableCode.language+`
`+r.executableCode.code+"\n```\n"),r.codeExecutionResult&&i.push("\n```\n"+r.codeExecutionResult.output+"\n```\n");return i.length>0?i.join(""):""}function ht(t){var e,n,s,o;const i=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(const r of(o=(s=t.candidates)===null||s===void 0?void 0:s[0].content)===null||o===void 0?void 0:o.parts)r.functionCall&&i.push(r.functionCall);if(i.length>0)return i}const le=[$.RECITATION,$.SAFETY,$.LANGUAGE];function F(t){return!!t.finishReason&&le.includes(t.finishReason)}function A(t){var e,n,s;let o="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)o+="Response was blocked",!((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(o+=` due to ${t.promptFeedback.blockReason}`),!((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(o+=`: ${t.promptFeedback.blockReasonMessage}`);else if(!((s=t.candidates)===null||s===void 0)&&s[0]){const i=t.candidates[0];F(i)&&(o+=`Candidate was blocked due to ${i.finishReason}`,i.finishMessage&&(o+=`: ${i.finishMessage}`))}return o}function G(t){return this instanceof G?(this.v=t,this):new G(t)}function de(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var s=n.apply(t,e||[]),o,i=[];return o={},r("next"),r("throw"),r("return"),o[Symbol.asyncIterator]=function(){return this},o;function r(h){s[h]&&(o[h]=function(f){return new Promise(function(g,E){i.push([h,f,g,E])>1||a(h,f)})})}function a(h,f){try{c(s[h](f))}catch(g){p(i[0][3],g)}}function c(h){h.value instanceof G?Promise.resolve(h.value.v).then(u,m):p(i[0][2],h)}function u(h){a("next",h)}function m(h){a("throw",h)}function p(h,f){h(f),i.shift(),i.length&&a(i[0][0],i[0][1])}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gt=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function ue(t){const e=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=ge(e),[s,o]=n.tee();return{stream:he(s),response:fe(o)}}async function fe(t){const e=[],n=t.getReader();for(;;){const{done:s,value:o}=await n.read();if(s)return X(pe(e));e.push(o)}}function he(t){return de(this,arguments,function*(){const n=t.getReader();for(;;){const{value:s,done:o}=yield G(n.read());if(o)break;yield yield G(X(s))}})}function ge(t){const e=t.getReader();return new ReadableStream({start(s){let o="";return i();function i(){return e.read().then(({value:r,done:a})=>{if(a){if(o.trim()){s.error(new y("Failed to parse stream"));return}s.close();return}o+=r;let c=o.match(gt),u;for(;c;){try{u=JSON.parse(c[1])}catch{s.error(new y(`Error parsing JSON response: "${c[1]}"`));return}s.enqueue(u),o=o.substring(c[0].length),c=o.match(gt)}return i()}).catch(r=>{let a=r;throw a.stack=r.stack,a.name==="AbortError"?a=new xt("Request aborted when reading from the stream"):a=new y("Error reading from the stream"),a})}}})}function pe(t){const e=t[t.length-1],n={promptFeedback:e==null?void 0:e.promptFeedback};for(const s of t){if(s.candidates){let o=0;for(const i of s.candidates)if(n.candidates||(n.candidates=[]),n.candidates[o]||(n.candidates[o]={index:o}),n.candidates[o].citationMetadata=i.citationMetadata,n.candidates[o].groundingMetadata=i.groundingMetadata,n.candidates[o].finishReason=i.finishReason,n.candidates[o].finishMessage=i.finishMessage,n.candidates[o].safetyRatings=i.safetyRatings,i.content&&i.content.parts){n.candidates[o].content||(n.candidates[o].content={role:i.content.role||"user",parts:[]});const r={};for(const a of i.content.parts)a.text&&(r.text=a.text),a.functionCall&&(r.functionCall=a.functionCall),a.executableCode&&(r.executableCode=a.executableCode),a.codeExecutionResult&&(r.codeExecutionResult=a.codeExecutionResult),Object.keys(r).length===0&&(r.text=""),n.candidates[o].content.parts.push(r)}o++}s.usageMetadata&&(n.usageMetadata=s.usageMetadata)}return n}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _t(t,e,n,s){const o=await U(e,T.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),s);return ue(o)}async function bt(t,e,n,s){const i=await(await U(e,T.GENERATE_CONTENT,t,!1,JSON.stringify(n),s)).json();return{response:X(i)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function j(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(const n of t)typeof n=="string"?e.push({text:n}):e.push(n);return me(e)}function me(t){const e={role:"user",parts:[]},n={role:"function",parts:[]};let s=!1,o=!1;for(const i of t)"functionResponse"in i?(n.parts.push(i),o=!0):(e.parts.push(i),s=!0);if(s&&o)throw new y("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!s&&!o)throw new y("No content is provided for sending chat message.");return s?e:n}function Ee(t,e){var n;let s={model:e==null?void 0:e.model,generationConfig:e==null?void 0:e.generationConfig,safetySettings:e==null?void 0:e.safetySettings,tools:e==null?void 0:e.tools,toolConfig:e==null?void 0:e.toolConfig,systemInstruction:e==null?void 0:e.systemInstruction,cachedContent:(n=e==null?void 0:e.cachedContent)===null||n===void 0?void 0:n.name,contents:[]};const o=t.generateContentRequest!=null;if(t.contents){if(o)throw new S("CountTokensRequest must have one of contents or generateContentRequest, not both.");s.contents=t.contents}else if(o)s=Object.assign(Object.assign({},s),t.generateContentRequest);else{const i=j(t);s.contents=[i]}return{generateContentRequest:s}}function pt(t){let e;return t.contents?e=t:e={contents:[j(t)]},t.systemInstruction&&(e.systemInstruction=wt(t.systemInstruction)),e}function ve(t){return typeof t=="string"||Array.isArray(t)?{content:j(t)}:t}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mt=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],Ce={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function ye(t){let e=!1;for(const n of t){const{role:s,parts:o}=n;if(!e&&s!=="user")throw new y(`First content should be with role 'user', got ${s}`);if(!it.includes(s))throw new y(`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(it)}`);if(!Array.isArray(o))throw new y("Content should have 'parts' property with an array of Parts");if(o.length===0)throw new y("Each Content should have at least one part");const i={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(const a of o)for(const c of mt)c in a&&(i[c]+=1);const r=Ce[s];for(const a of mt)if(!r.includes(a)&&i[a]>0)throw new y(`Content with role '${s}' can't contain '${a}' part`);e=!0}}function Et(t){var e;if(t.candidates===void 0||t.candidates.length===0)return!1;const n=(e=t.candidates[0])===null||e===void 0?void 0:e.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(const s of n.parts)if(s===void 0||Object.keys(s).length===0||s.text!==void 0&&s.text==="")return!1;return!0}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vt="SILENT_ERROR";class xe{constructor(e,n,s,o={}){this.model=n,this.params=s,this._requestOptions=o,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=e,s!=null&&s.history&&(ye(s.history),this._history=s.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(e,n={}){var s,o,i,r,a,c;await this._sendPromise;const u=j(e),m={safetySettings:(s=this.params)===null||s===void 0?void 0:s.safetySettings,generationConfig:(o=this.params)===null||o===void 0?void 0:o.generationConfig,tools:(i=this.params)===null||i===void 0?void 0:i.tools,toolConfig:(r=this.params)===null||r===void 0?void 0:r.toolConfig,systemInstruction:(a=this.params)===null||a===void 0?void 0:a.systemInstruction,cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,contents:[...this._history,u]},p=Object.assign(Object.assign({},this._requestOptions),n);let h;return this._sendPromise=this._sendPromise.then(()=>bt(this._apiKey,this.model,m,p)).then(f=>{var g;if(Et(f.response)){this._history.push(u);const E=Object.assign({parts:[],role:"model"},(g=f.response.candidates)===null||g===void 0?void 0:g[0].content);this._history.push(E)}else{const E=A(f.response);E&&console.warn(`sendMessage() was unsuccessful. ${E}. Inspect response object for details.`)}h=f}).catch(f=>{throw this._sendPromise=Promise.resolve(),f}),await this._sendPromise,h}async sendMessageStream(e,n={}){var s,o,i,r,a,c;await this._sendPromise;const u=j(e),m={safetySettings:(s=this.params)===null||s===void 0?void 0:s.safetySettings,generationConfig:(o=this.params)===null||o===void 0?void 0:o.generationConfig,tools:(i=this.params)===null||i===void 0?void 0:i.tools,toolConfig:(r=this.params)===null||r===void 0?void 0:r.toolConfig,systemInstruction:(a=this.params)===null||a===void 0?void 0:a.systemInstruction,cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,contents:[...this._history,u]},p=Object.assign(Object.assign({},this._requestOptions),n),h=_t(this._apiKey,this.model,m,p);return this._sendPromise=this._sendPromise.then(()=>h).catch(f=>{throw new Error(vt)}).then(f=>f.response).then(f=>{if(Et(f)){this._history.push(u);const g=Object.assign({},f.candidates[0].content);g.role||(g.role="model"),this._history.push(g)}else{const g=A(f);g&&console.warn(`sendMessageStream() was unsuccessful. ${g}. Inspect response object for details.`)}}).catch(f=>{f.message!==vt&&console.error(f)}),h}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _e(t,e,n,s){return(await U(e,T.COUNT_TOKENS,t,!1,JSON.stringify(n),s)).json()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function be(t,e,n,s){return(await U(e,T.EMBED_CONTENT,t,!1,JSON.stringify(n),s)).json()}async function we(t,e,n,s){const o=n.requests.map(r=>Object.assign(Object.assign({},r),{model:e}));return(await U(e,T.BATCH_EMBED_CONTENTS,t,!1,JSON.stringify({requests:o}),s)).json()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ct{constructor(e,n,s={}){this.apiKey=e,this._requestOptions=s,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=wt(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(e,n={}){var s;const o=pt(e),i=Object.assign(Object.assign({},this._requestOptions),n);return bt(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(s=this.cachedContent)===null||s===void 0?void 0:s.name},o),i)}async generateContentStream(e,n={}){var s;const o=pt(e),i=Object.assign(Object.assign({},this._requestOptions),n);return _t(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(s=this.cachedContent)===null||s===void 0?void 0:s.name},o),i)}startChat(e){var n;return new xe(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},e),this._requestOptions)}async countTokens(e,n={}){const s=Ee(e,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),o=Object.assign(Object.assign({},this._requestOptions),n);return _e(this.apiKey,this.model,s,o)}async embedContent(e,n={}){const s=ve(e),o=Object.assign(Object.assign({},this._requestOptions),n);return be(this.apiKey,this.model,s,o)}async batchEmbedContents(e,n={}){const s=Object.assign(Object.assign({},this._requestOptions),n);return we(this.apiKey,this.model,e,s)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(e){this.apiKey=e}getGenerativeModel(e,n){if(!e.model)throw new y("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new Ct(this.apiKey,e,n)}getGenerativeModelFromCachedContent(e,n,s){if(!e.name)throw new S("Cached content must contain a `name` field.");if(!e.model)throw new S("Cached content must contain a `model` field.");const o=["model","systemInstruction"];for(const r of o)if(n!=null&&n[r]&&e[r]&&(n==null?void 0:n[r])!==e[r]){if(r==="model"){const a=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,c=e.model.startsWith("models/")?e.model.replace("models/",""):e.model;if(a===c)continue}throw new S(`Different value for "${r}" specified in modelParams (${n[r]}) and cachedContent (${e[r]})`)}const i=Object.assign(Object.assign({},n),{model:e.model,tools:e.tools,toolConfig:e.toolConfig,systemInstruction:e.systemInstruction,cachedContent:e});return new Ct(this.apiKey,i,s)}}const Ie="gemini-flash-latest";function Re(t,e){const n=[];let s=3200;const o=(i,r)=>{if(i.length<=r)return i;const a=Math.floor(r*.6);return i.slice(0,a)+" … "+i.slice(-(r-a-3))};for(let i=t.length-1;i>0&&n.length<6&&s>=300;i--){const r=t[i],a=t[i-1];if(r.role!=="model"||a.role!=="user"||r.error||!r.text.trim())continue;const c=o(a.text,Math.min(600,Math.floor(s/2))),u=o(r.text,Math.min(1600,s-c.length));n.unshift({role:"user",parts:[{text:c}]},{role:"model",parts:[{text:u}]}),s-=c.length+u.length,i--}return[...n,{role:"user",parts:[{text:e}]}]}async function Ae({apiKey:t,model:e,systemPrompt:n,history:s,question:o,onText:i}){const a=await new Oe(t).getGenerativeModel({model:e}).generateContentStream({systemInstruction:n,contents:Re(s,o)});let c="";for await(const u of a.stream)c+=u.text(),i(c);return c}function Se(t,e){if(t instanceof J){const n=t.message??"";if(t.status===400&&/api key/i.test(n))return"Gemini API 키가 올바르지 않아요. private/vault.json 의 geminiApiKey 를 확인해 주세요.";if(t.status===401||t.status===403)return"Gemini API 키를 쓸 권한이 없어요. 키의 사이트 제한 설정이나 사용 설정을 확인해 주세요.";if(t.status===404)return`Gemini 모델(${e})을 찾을 수 없어요. private/vault.json 의 geminiModel 을 확인해 주세요.`;if(t.status===429)return"지금은 질문이 너무 많거나 오늘 사용량을 다 썼어요. 잠시 후 다시 물어봐 주세요 🙏";if(t.status&&t.status>=500)return"Gemini 서버에 잠깐 문제가 있어요. 조금 뒤에 다시 물어봐 주세요."}return t instanceof N?"이 질문에는 답변이 차단되었어요. 다르게 물어봐 줄래요?":t instanceof TypeError?"인터넷 연결을 확인해 주세요.":"죄송합니다. 메시지 처리 중 오류가 발생했습니다."}let Ne=1;const L=St()(t=>({messages:[],isOpen:!1,setOpen:e=>t({isOpen:e}),add:e=>{const n=Ne++;return t(s=>({messages:[...s.messages,{...e,id:n}]})),n},update:(e,n)=>t(s=>({messages:s.messages.map(o=>o.id===e?{...o,...n}:o)})),clear:()=>t({messages:[],isOpen:!1})}));V.subscribe((t,e)=>{e.status==="authenticated"&&t.status!=="authenticated"&&(L.getState().clear(),Ft())});const Te=_.lazy(()=>Nt(()=>import("./ChatMarkdown-BgMmsrQx.js"),__vite__mapDeps([0,1,2,3]))),Me=b("div",{target:"e1hy6urk11"})("padding:10px;position:fixed;bottom:30px;right:100px;width:min(1000px, calc(100vw - 130px));height:350px;max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);box-sizing:border-box;background-color:#ffffff;border-radius:15px;box-shadow:0 10px 30px rgba(0, 0, 0, 0.2);display:flex;flex-direction:column;overflow:hidden;z-index:999;transform-origin:bottom right;opacity:",t=>t.isOpen?1:0,";visibility:",t=>t.isOpen?"visible":"hidden",";pointer-events:",t=>t.isOpen?"auto":"none",";transform:",t=>t.isOpen?"scale(1) translateY(0)":"scale(0.1) translateY(20px)",";transition:all 0.3s ease-in-out;@media (max-width: 768px),(pointer: coarse) and (max-height: 520px){left:max(10px, env(safe-area-inset-left));right:max(10px, env(safe-area-inset-right));bottom:calc(var(--keyboard-inset, 0px) + max(12px, env(safe-area-inset-bottom)) + 70px);width:auto;height:420px;max-height:calc(var(--chat-viewport, 100vh) - 145px);padding:8px;}@media (orientation: landscape) and (max-height: 520px){left:auto;right:max(82px, calc(env(safe-area-inset-right) + 72px));bottom:calc(var(--keyboard-inset, 0px) + 8px);width:min(570px, calc(100% - 100px - env(safe-area-inset-left) - env(safe-area-inset-right)));max-height:calc(var(--chat-viewport, 100vh) - 68px);}"),Le=b("div",{target:"e1hy6urk10"})({name:"6jfz15",styles:"flex:1 1 auto;min-height:0;overflow-y:auto;padding:15px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain"}),ke=b("div",{shouldForwardProp:t=>t!=="from"&&t!=="isError",target:"e1hy6urk9"})("padding:10px 15px;border-radius:18px;max-width:80%;overflow-wrap:anywhere;box-sizing:border-box;pre,table{display:block;max-width:100%;overflow-x:auto;}white-space:",t=>t.from==="user"?"pre-wrap":"normal",";font-size:14px;line-height:1.5;align-self:",t=>t.from==="user"?"flex-end":"flex-start",";background-color:",t=>t.from==="user"?"#3498db":t.isError?"#fdecea":"#e9ecef",";color:",t=>t.from==="user"?"#ffffff":t.isError?"#b23b3b":"#333333",";p{margin:0;}p+p,ul,ol{margin-top:6px;}ul,ol{margin-bottom:0;padding-left:1.2em;}a{color:#8e44ad;font-weight:bold;text-decoration:underline;}@media (max-width: 768px){font-size:15px;}"),De=b("div",{target:"e1hy6urk8"})({name:"1o4lepk",styles:"margin:auto 0;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:15px;color:#555;text-align:center;word-break:keep-all"}),$e=b("div",{target:"e1hy6urk7"})({name:"58n5c0",styles:"display:flex;flex-wrap:wrap;justify-content:center;gap:8px"}),Ge=b("button",{target:"e1hy6urk6"})({name:"1iiax3e",styles:"padding:7px 12px;border-radius:999px;border:1px solid #d9c2ea;background:#faf5ff;color:#6c3483;font-size:13px;cursor:pointer;word-break:keep-all;&:hover{background:#f1e4fb;}"}),yt=b("div",{target:"e1hy6urk5"})({name:"93glph",styles:"margin:auto;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:15px;color:#555;text-align:center;word-break:keep-all"}),je=b("form",{target:"e1hy6urk4"})({name:"u7wcss",styles:"display:flex;padding-top:10px;border-top:1px solid #e0e0e0;opacity:1;@media (max-width: 768px){padding:8px 2px 2px;}"}),Ue=b("div",{target:"e1hy6urk3"})({name:"1o1yh9l",styles:"min-width:0;position:relative;flex:1;display:flex;align-items:center"}),He=b("input",{target:"e1hy6urk2"})({name:"1oshuz",styles:"flex-grow:1;min-width:0;border-radius:20px;padding:10px 56px 10px 15px;font-size:14px;border:1px solid #ddd;background:#fff;color:#222;&:focus{outline:none;border-color:transparent;box-shadow:0 0 0 2px rgba(52, 152, 219, 0.2);}@media (max-width: 768px),(pointer: coarse){font-size:16px;}"}),Fe=b("button",{target:"e1hy6urk1"})({name:"14raqcq",styles:"position:absolute;right:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(45deg, #e0f3ffff, #8e44ad);border:none;color:white;width:40px;height:25px;border-radius:100px;font-size:14px;cursor:pointer;&:hover{background:linear-gradient(45deg, #e0f3ffff, #8e44ad);}&:disabled{background-color:#bdc3c7;cursor:not-allowed;opacity:0.6;}"}),Ke=b(jt,{target:"e1hy6urk0"})({name:"131g6r4",styles:"color:#285353ff;width:16px;height:16px;pointer-events:none"}),Ve=()=>{const t=Tt(),e=V(d=>d.status),n=V(d=>d.content),s=n==null?void 0:n.geminiApiKey,o=(n==null?void 0:n.geminiModel)||Ie,i=e==="authenticated"&&!!s,r=L(d=>d.messages),a=L(d=>d.isOpen),{add:c,update:u,setOpen:m}=L.getState(),[p,h]=_.useState(null),[f,g]=_.useState(""),[E,O]=_.useState(!1),M=_.useRef(null),k=_.useRef(null);_.useEffect(()=>{const d=k.current,x=window.visualViewport;if(!a||!d||!x)return;const I=()=>{const B=Math.max(0,window.innerHeight-x.height-x.offsetTop);d.style.setProperty("--keyboard-inset",`${B}px`),d.style.setProperty("--chat-viewport",`${x.height}px`)};return I(),x.addEventListener("resize",I),x.addEventListener("scroll",I),()=>{x.removeEventListener("resize",I),x.removeEventListener("scroll",I),d.style.removeProperty("--keyboard-inset"),d.style.removeProperty("--chat-viewport")}},[a]),_.useEffect(()=>{if(!a||e!=="authenticated"||p)return;let d=!0;return tt().then(x=>{d&&h(x??et(n))}),()=>{d=!1}},[a,e,p,n]),_.useEffect(()=>{e!=="authenticated"&&(h(null),g(""))},[e]),_.useEffect(()=>{M.current&&(M.current.scrollTop=M.current.scrollHeight)},[r,a]);const P=_.useMemo(()=>Wt(p??[]),[p]),Y=()=>{m(!L.getState().isOpen)},l=d=>t(d),v=async d=>{var Q,Z;const x=d.trim();if(!x||E||!i||!s)return;const I=L.getState().messages,B=((Q=[...I].reverse().find(R=>R.role==="user"))==null?void 0:Q.text)??"",Ot=(Z=[...I].reverse().find(R=>R.role==="model"&&!R.error))==null?void 0:Z.text;c({role:"user",text:x}),g(""),O(!0);const q=c({role:"model",text:""});try{const R=p??await tt()??et(n),It=zt({entries:R,content:n,question:x,previousQuestion:B,previousAnswer:Ot});(await Ae({apiKey:s,model:o,systemPrompt:It,history:I,question:x,onText:Rt=>u(q,{text:Rt})})).trim()||u(q,{text:"음… 뭐라고 답해야 할지 모르겠어요. 다시 물어봐 줄래요?",error:!0})}catch(R){console.error("Gemini API call failed:",R),u(q,{text:Se(R,o),error:!0})}finally{O(!1)}},w=d=>{d.preventDefault(),v(f)};return D("div",{ref:k,style:{display:"contents"},children:[C("button",{className:"memory-orb",onClick:Y,type:"button","aria-expanded":a,"aria-label":a?"대화 닫기":"쑤챔이와 대화하기",children:C("span",{className:"orb-glass","aria-hidden":"true",children:C("i",{})})}),D(Me,{isOpen:a,"aria-hidden":!a,children:[C(Le,{ref:M,"aria-live":"polite",children:e!=="authenticated"?C(yt,{children:"로그인하면 쑤챔이와 대화할 수 있어요 💕"}):s?r.length===0?D(De,{children:[D("span",{children:["안녕! 나는 쑤챔이야 💕",C("br",{}),"우리가 남긴 데이트·여행 기록을 기억하고 있어. 뭐든 물어봐!"]}),C($e,{children:P.map(d=>C(Ge,{type:"button",onClick:()=>void v(d),disabled:E,children:d},d))})]}):r.map(d=>C(ke,{from:d.role,isError:d.error,children:d.role==="user"||d.error?d.text:d.text?C(_.Suspense,{fallback:d.text,children:C(Te,{text:d.text,onNavigate:l})}):"생각 중..."},d.id)):C(yt,{children:"Gemini API 키가 아직 설정되지 않았어요. (private/vault.json 의 geminiApiKey)"})}),C(je,{onSubmit:w,children:D(Ue,{children:[C(He,{type:"text",value:f,onChange:d=>g(d.target.value),placeholder:i?"우리 추억에 대해 물어보세요...":"로그인 후 이용할 수 있어요",disabled:E||!i,enterKeyHint:"send","aria-label":"쑤챔이에게 보낼 메시지"}),C(Fe,{type:"submit","aria-label":"보내기",disabled:E||!i||!f.trim(),children:C(Ke,{size:16})})]})})]})]})};Mt`
  to { transform: rotateY(360deg); }
`;export{Ve as G};
