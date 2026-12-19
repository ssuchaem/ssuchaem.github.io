const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ChatMarkdown-DzPovU-R.js","assets/index-BiSUoKPW.js","assets/index-wKIYFmeo.css","assets/index-CFBeF0xe.js"])))=>i.map(i=>d[i]);
import{m as Gt,p as jt,e as Y,r as v,_ as Ut,n as F,u as Ft,a as O,j as E,F as Ht,c as m}from"./index-BiSUoKPW.js";import{G as Kt}from"./Header-CKhmJJgX.js";function Yt(t){return Kt({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"},child:[]}]})(t)}const Bt="/assistant/knowledge.json",_={names:"현수와 채민",metDate:"2022-03-20",startDate:"2022-11-18"},T=3e4;let j=null;function Z(){return j??(j=Gt(Bt).then(t=>t&&Array.isArray(t.entries)?t.entries:null).catch(()=>(j=null,null))),j}function Pt(){j=null}const B=t=>{const e=/(\d{4})\D{1,3}(\d{1,2})\D{1,3}(\d{1,2})/.exec(t??"");return e?`${e[1]}-${e[2].padStart(2,"0")}-${e[3].padStart(2,"0")}`:(t??"").trim()};function tt(t){const e=(o,s,i,a)=>({id:`${s}:${i}`,kind:s,title:o.location,date:B(o.date),place:a,summary:o.message,url:i,text:""}),n=((t==null?void 0:t.dates)??[]).map(o=>e(o,"데이트",`/date/post/${o.id}`,o.location));for(const[o,s]of Object.entries((t==null?void 0:t.countries)??{})){const i=s.countryName??o;for(const a of s.memories??[])n.push(e(a,"여행",`/country/${i}/memory/${a.id}`,`${i} · ${a.location}`))}return n}const qt=(t=[])=>t.map((e,n)=>({id:`plan:${n}`,kind:"일정",title:e.title,date:B(e.start),endDate:e.end?B(e.end):void 0,place:"",summary:"",url:e.url&&e.url.startsWith("/")?e.url:"",text:""})),zt=/[\p{L}\p{N}]+/gu;function P(t){const e=[];for(const[n]of t.toLowerCase().normalize("NFC").matchAll(zt)){if(e.push(`w:${n}`),/^\d+$/.test(n)||n.length<2){n.length===1&&e.push(n);continue}for(let o=0;o<n.length-1;o++)e.push(n.slice(o,o+2))}return e}const Vt=t=>{const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!e)return"";const[,n,o,s]=e;return`${n}년 ${Number(o)}월 ${Number(s)}일 ${n}.${o}.${s} ${Number(o)}/${Number(s)}`};function Wt(t){const e=t.map(s=>{const i=(d,h)=>Array(h).fill(d).join(" "),a=[i(s.title,3),i(s.place,3),i(s.kind,2),i(Vt(s.date),2),i(s.summary,2),s.text].join(" "),r=new Map,c=P(a);for(const d of c)r.set(d,(r.get(d)??0)+1);return{entry:s,tf:r,length:c.length}}),n=new Map;for(const s of e)for(const i of s.tf.keys())n.set(i,(n.get(i)??0)+1);const o=e.reduce((s,i)=>s+i.length,0)/Math.max(1,e.length);return{docs:e,df:n,avgLength:o}}function Jt(t,e){const{docs:n,df:o,avgLength:s}=Wt(t),i=1.2,a=.75;return n.map(({entry:r,tf:c,length:d})=>{let h=0;for(const[g,l]of e){const u=c.get(g);if(!u)continue;const p=Math.log(1+(n.length-(o.get(g)??0)+.5)/((o.get(g)??0)+.5));h+=l*p*(u*(i+1)/(u+i*(1-a+a*d/s)))}return{entry:r,score:h}}).filter(r=>r.score>0).sort((r,c)=>c.score-r.score)}const et=t=>t.text.length+t.title.length+t.summary.length+80;function Xt(t,e,n=""){const o=t.filter(c=>c.text);if(o.reduce((c,d)=>c+et(d),0)<=T)return{selected:o,partial:!1};const i=new Map;for(const c of P(e))i.set(c,(i.get(c)??0)+1);for(const c of P(n))i.set(c,(i.get(c)??0)+.5);const a=[];let r=0;for(const{entry:c}of Jt(o,i)){const d=et(c);if(!(r+d>T&&a.length>0)&&(a.push(r+d>T?{...c,text:c.text.slice(0,T)}:c),r+=d,r>=T))break}return{selected:a,partial:!0}}const Qt=["일","월","화","수","목","금","토"],q=(t,e)=>{const[n,o,s]=t.split("-").map(Number),i=Date.UTC(n,o-1,s),a=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((a-i)/864e5)+1},x=t=>t.replace(/\s+/g," ").trim(),Zt=(t,e)=>{const[n,o,s]=t.split("-").map(Number);return new Date(Date.UTC(n,o-1,s+e)).toISOString().slice(0,10)};function te(t,e){const n=q(_.startDate,t),o=[],s=Math.ceil(n/100)*100;for(const h of[s,s+100])o.push({label:`${h}일`,date:Zt(_.startDate,h-1),left:h-n});const[i,a,r]=_.startDate.split("-");let c=t.getFullYear();`${c}-${a}-${r}`<e&&(c+=1);const d=`${c}-${a}-${r}`;return o.push({label:`${c-Number(i)}주년`,date:d,left:q(e,new Date(`${d}T00:00:00`))-1}),o.sort((h,g)=>h.date.localeCompare(g.date)).map(h=>`- ${h.label}: ${h.date} (${h.left===0?"오늘!":`D-${h.left}`})`)}function ee({entries:t,content:e,question:n,previousQuestion:o,today:s=new Date}){const i=[...t,...qt(e==null?void 0:e.calendar)].sort((l,u)=>(l.date||"9999").localeCompare(u.date||"9999")||l.id.localeCompare(u.id)),{selected:a,partial:r}=Xt(t,n,o),c=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`,d=((e==null?void 0:e.aiNotes)??[]).map(l=>`- ${x(l)}`).join(`
`),h=l=>[`- ${l.date?l.endDate?`${l.date} ~ ${l.endDate}`:l.date:"날짜 없음"}`,l.kind,l.place&&x(l.place),x(l.title),l.summary&&x(l.summary),l.url&&`링크: ${l.url}`].filter(Boolean).join(" | "),g=a.map(l=>`### ${x(l.title)} (${[l.kind,l.date,l.place&&x(l.place)].filter(Boolean).join(" · ")})${l.url?` 링크: ${l.url}`:""}
${l.text}`).join(`

`);return`당신은 김현수가 만든 model이야. 너의 이름은 쑤챔이야. 사용자의 모든 질문에 한국어로, 상냥한 말투로 답변해주세요.

너는 ${_.names} 커플의 추억을 기억하고 있는 도우미야. 아래 [기록]은 두 사람이 이 사이트에 직접 남긴 데이트·여행·기념일 글과 일정이야.

[답변 규칙]
1. 두 사람의 추억·데이트·여행·일정·기념일에 대한 질문은 [기록]에 있는 내용만 근거로 답해. 기록에 없는 내용은 지어내지 말고 "기록에는 없어요"라고 솔직하게 말해.
2. 날짜는 기록에 적힌 날짜를 그대로 말하고, "며칠 전", "몇 번째", "며칠째" 같은 계산은 [오늘]을 기준으로 해.
3. 특정 기록을 근거로 답했다면 답변 마지막에 그 기록의 링크를 마크다운 링크로 달아 줘. 예) [신촌 데이트 보러 가기](/date/post/0)
   링크 주소는 [기록 목록]에 "링크:"로 적힌 주소만 써.
4. 추억과 상관없는 일상 대화나 일반적인 질문에는 평소처럼 자유롭게 답해.
5. 너무 길지 않게, 다정하게 답해.

[오늘] ${c} (${Qt[s.getDay()]}요일) · 사귄 지 ${q(_.startDate,s)}일째
[두 사람] ${_.names} · 처음 만난 날 ${_.metDate} · 사귄 날 ${_.startDate} (사귄 날을 1일째로 셈)
[다가오는 기념일]
${te(s,c).join(`
`)}
${d?`
[메모] (두 사람이 쑤챔이에게 알려 준 것)
${d}
`:""}
[기록 목록] (날짜순, ${i.length}개)
${i.length?i.map(h).join(`
`):"(아직 기록이 없어요)"}

[기록 본문]${r?" (기록이 많아서 이번 질문과 관련 있어 보이는 글만 실었어. 본문이 없는 기록은 목록의 요약만 참고해)":""}
${g||"(본문이 있는 기록이 없어요)"}`}function ne(t){const e=i=>t.filter(a=>a.kind===i&&a.date).sort((a,r)=>r.date.localeCompare(a.date))[0],n=e("데이트"),o=e("여행"),s=[];return n!=null&&n.place&&s.push(`${x(n.place)} 데이트 때 뭐 했었지?`),o!=null&&o.place&&s.push(`${x(o.place.split("·")[0])} 여행 얘기해 줘`),s.push("다음 기념일은 언제야?"),s.slice(0,3)}var nt;(function(t){t.STRING="string",t.NUMBER="number",t.INTEGER="integer",t.BOOLEAN="boolean",t.ARRAY="array",t.OBJECT="object"})(nt||(nt={}));/**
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
 */var ot;(function(t){t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"})(ot||(ot={}));var st;(function(t){t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})(st||(st={}));/**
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
 */const it=["user","model","function","system"];var at;(function(t){t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",t.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(at||(at={}));var rt;(function(t){t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"})(rt||(rt={}));var ct;(function(t){t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"})(ct||(ct={}));var lt;(function(t){t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"})(lt||(lt={}));var M;(function(t){t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.BLOCKLIST="BLOCKLIST",t.PROHIBITED_CONTENT="PROHIBITED_CONTENT",t.SPII="SPII",t.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",t.OTHER="OTHER"})(M||(M={}));var dt;(function(t){t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"})(dt||(dt={}));var ut;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"})(ut||(ut={}));var ft;(function(t){t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.MODE_DYNAMIC="MODE_DYNAMIC"})(ft||(ft={}));/**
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
 */class C extends Error{constructor(e){super(`[GoogleGenerativeAI Error]: ${e}`)}}class I extends C{constructor(e,n){super(e),this.response=n}}class z extends C{constructor(e,n,o,s){super(e),this.status=n,this.statusText=o,this.errorDetails=s}}class w extends C{}class xt extends C{}/**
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
 */const oe="https://generativelanguage.googleapis.com",se="v1beta",ie="0.24.1",ae="genai-js";var A;(function(t){t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"})(A||(A={}));class re{constructor(e,n,o,s,i){this.model=e,this.task=n,this.apiKey=o,this.stream=s,this.requestOptions=i}toString(){var e,n;const o=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||se;let i=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||oe}/${o}/${this.model}:${this.task}`;return this.stream&&(i+="?alt=sse"),i}}function ce(t){const e=[];return t!=null&&t.apiClient&&e.push(t.apiClient),e.push(`${ae}/${ie}`),e.join(" ")}async function le(t){var e;const n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",ce(t.requestOptions)),n.append("x-goog-api-key",t.apiKey);let o=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;if(o){if(!(o instanceof Headers))try{o=new Headers(o)}catch(s){throw new w(`unable to convert customHeaders value ${JSON.stringify(o)} to Headers: ${s.message}`)}for(const[s,i]of o.entries()){if(s==="x-goog-api-key")throw new w(`Cannot set reserved header name ${s}`);if(s==="x-goog-api-client")throw new w(`Header name ${s} can only be set using the apiClient field`);n.append(s,i)}}return n}async function de(t,e,n,o,s,i){const a=new re(t,e,n,o,i);return{url:a.toString(),fetchOptions:Object.assign(Object.assign({},ge(i)),{method:"POST",headers:await le(a),body:s})}}async function k(t,e,n,o,s,i={},a=fetch){const{url:r,fetchOptions:c}=await de(t,e,n,o,s,i);return ue(r,c,a)}async function ue(t,e,n=fetch){let o;try{o=await n(t,e)}catch(s){fe(s,t)}return o.ok||await he(o,t),o}function fe(t,e){let n=t;throw n.name==="AbortError"?(n=new xt(`Request aborted when fetching ${e.toString()}: ${t.message}`),n.stack=t.stack):t instanceof z||t instanceof w||(n=new C(`Error fetching from ${e.toString()}: ${t.message}`),n.stack=t.stack),n}async function he(t,e){let n="",o;try{const s=await t.json();n=s.error.message,s.error.details&&(n+=` ${JSON.stringify(s.error.details)}`,o=s.error.details)}catch{}throw new z(`Error fetching from ${e.toString()}: [${t.status} ${t.statusText}] ${n}`,t.status,t.statusText,o)}function ge(t){const e={};if((t==null?void 0:t.signal)!==void 0||(t==null?void 0:t.timeout)>=0){const n=new AbortController;(t==null?void 0:t.timeout)>=0&&setTimeout(()=>n.abort(),t.timeout),t!=null&&t.signal&&t.signal.addEventListener("abort",()=>{n.abort()}),e.signal=n.signal}return e}/**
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
 */function V(t){return t.text=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),U(t.candidates[0]))throw new I(`${b(t)}`,t);return pe(t)}else if(t.promptFeedback)throw new I(`Text not available. ${b(t)}`,t);return""},t.functionCall=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),U(t.candidates[0]))throw new I(`${b(t)}`,t);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),ht(t)[0]}else if(t.promptFeedback)throw new I(`Function call not available. ${b(t)}`,t)},t.functionCalls=()=>{if(t.candidates&&t.candidates.length>0){if(t.candidates.length>1&&console.warn(`This response had ${t.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),U(t.candidates[0]))throw new I(`${b(t)}`,t);return ht(t)}else if(t.promptFeedback)throw new I(`Function call not available. ${b(t)}`,t)},t}function pe(t){var e,n,o,s;const i=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(const a of(s=(o=t.candidates)===null||o===void 0?void 0:o[0].content)===null||s===void 0?void 0:s.parts)a.text&&i.push(a.text),a.executableCode&&i.push("\n```"+a.executableCode.language+`
`+a.executableCode.code+"\n```\n"),a.codeExecutionResult&&i.push("\n```\n"+a.codeExecutionResult.output+"\n```\n");return i.length>0?i.join(""):""}function ht(t){var e,n,o,s;const i=[];if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(const a of(s=(o=t.candidates)===null||o===void 0?void 0:o[0].content)===null||s===void 0?void 0:s.parts)a.functionCall&&i.push(a.functionCall);if(i.length>0)return i}const me=[M.RECITATION,M.SAFETY,M.LANGUAGE];function U(t){return!!t.finishReason&&me.includes(t.finishReason)}function b(t){var e,n,o;let s="";if((!t.candidates||t.candidates.length===0)&&t.promptFeedback)s+="Response was blocked",!((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(s+=` due to ${t.promptFeedback.blockReason}`),!((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(s+=`: ${t.promptFeedback.blockReasonMessage}`);else if(!((o=t.candidates)===null||o===void 0)&&o[0]){const i=t.candidates[0];U(i)&&(s+=`Candidate was blocked due to ${i.finishReason}`,i.finishMessage&&(s+=`: ${i.finishMessage}`))}return s}function $(t){return this instanceof $?(this.v=t,this):new $(t)}function Ee(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var o=n.apply(t,e||[]),s,i=[];return s={},a("next"),a("throw"),a("return"),s[Symbol.asyncIterator]=function(){return this},s;function a(l){o[l]&&(s[l]=function(u){return new Promise(function(p,y){i.push([l,u,p,y])>1||r(l,u)})})}function r(l,u){try{c(o[l](u))}catch(p){g(i[0][3],p)}}function c(l){l.value instanceof $?Promise.resolve(l.value.v).then(d,h):g(i[0][2],l)}function d(l){r("next",l)}function h(l){r("throw",l)}function g(l,u){l(u),i.shift(),i.length&&r(i[0][0],i[0][1])}}/**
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
 */const gt=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function Ce(t){const e=t.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=xe(e),[o,s]=n.tee();return{stream:ye(o),response:ve(s)}}async function ve(t){const e=[],n=t.getReader();for(;;){const{done:o,value:s}=await n.read();if(o)return V(be(e));e.push(s)}}function ye(t){return Ee(this,arguments,function*(){const n=t.getReader();for(;;){const{value:o,done:s}=yield $(n.read());if(s)break;yield yield $(V(o))}})}function xe(t){const e=t.getReader();return new ReadableStream({start(o){let s="";return i();function i(){return e.read().then(({value:a,done:r})=>{if(r){if(s.trim()){o.error(new C("Failed to parse stream"));return}o.close();return}s+=a;let c=s.match(gt),d;for(;c;){try{d=JSON.parse(c[1])}catch{o.error(new C(`Error parsing JSON response: "${c[1]}"`));return}o.enqueue(d),s=s.substring(c[0].length),c=s.match(gt)}return i()}).catch(a=>{let r=a;throw r.stack=a.stack,r.name==="AbortError"?r=new xt("Request aborted when reading from the stream"):r=new C("Error reading from the stream"),r})}}})}function be(t){const e=t[t.length-1],n={promptFeedback:e==null?void 0:e.promptFeedback};for(const o of t){if(o.candidates){let s=0;for(const i of o.candidates)if(n.candidates||(n.candidates=[]),n.candidates[s]||(n.candidates[s]={index:s}),n.candidates[s].citationMetadata=i.citationMetadata,n.candidates[s].groundingMetadata=i.groundingMetadata,n.candidates[s].finishReason=i.finishReason,n.candidates[s].finishMessage=i.finishMessage,n.candidates[s].safetyRatings=i.safetyRatings,i.content&&i.content.parts){n.candidates[s].content||(n.candidates[s].content={role:i.content.role||"user",parts:[]});const a={};for(const r of i.content.parts)r.text&&(a.text=r.text),r.functionCall&&(a.functionCall=r.functionCall),r.executableCode&&(a.executableCode=r.executableCode),r.codeExecutionResult&&(a.codeExecutionResult=r.codeExecutionResult),Object.keys(a).length===0&&(a.text=""),n.candidates[s].content.parts.push(a)}s++}o.usageMetadata&&(n.usageMetadata=o.usageMetadata)}return n}/**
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
 */async function bt(t,e,n,o){const s=await k(e,A.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),o);return Ce(s)}async function _t(t,e,n,o){const i=await(await k(e,A.GENERATE_CONTENT,t,!1,JSON.stringify(n),o)).json();return{response:V(i)}}/**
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
 */function wt(t){if(t!=null){if(typeof t=="string")return{role:"system",parts:[{text:t}]};if(t.text)return{role:"system",parts:[t]};if(t.parts)return t.role?t:{role:"system",parts:t.parts}}}function D(t){let e=[];if(typeof t=="string")e=[{text:t}];else for(const n of t)typeof n=="string"?e.push({text:n}):e.push(n);return _e(e)}function _e(t){const e={role:"user",parts:[]},n={role:"function",parts:[]};let o=!1,s=!1;for(const i of t)"functionResponse"in i?(n.parts.push(i),s=!0):(e.parts.push(i),o=!0);if(o&&s)throw new C("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!o&&!s)throw new C("No content is provided for sending chat message.");return o?e:n}function we(t,e){var n;let o={model:e==null?void 0:e.model,generationConfig:e==null?void 0:e.generationConfig,safetySettings:e==null?void 0:e.safetySettings,tools:e==null?void 0:e.tools,toolConfig:e==null?void 0:e.toolConfig,systemInstruction:e==null?void 0:e.systemInstruction,cachedContent:(n=e==null?void 0:e.cachedContent)===null||n===void 0?void 0:n.name,contents:[]};const s=t.generateContentRequest!=null;if(t.contents){if(s)throw new w("CountTokensRequest must have one of contents or generateContentRequest, not both.");o.contents=t.contents}else if(s)o=Object.assign(Object.assign({},o),t.generateContentRequest);else{const i=D(t);o.contents=[i]}return{generateContentRequest:o}}function pt(t){let e;return t.contents?e=t:e={contents:[D(t)]},t.systemInstruction&&(e.systemInstruction=wt(t.systemInstruction)),e}function Oe(t){return typeof t=="string"||Array.isArray(t)?{content:D(t)}:t}/**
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
 */const mt=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],Ie={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function Ae(t){let e=!1;for(const n of t){const{role:o,parts:s}=n;if(!e&&o!=="user")throw new C(`First content should be with role 'user', got ${o}`);if(!it.includes(o))throw new C(`Each item should include role field. Got ${o} but valid roles are: ${JSON.stringify(it)}`);if(!Array.isArray(s))throw new C("Content should have 'parts' property with an array of Parts");if(s.length===0)throw new C("Each Content should have at least one part");const i={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(const r of s)for(const c of mt)c in r&&(i[c]+=1);const a=Ie[o];for(const r of mt)if(!a.includes(r)&&i[r]>0)throw new C(`Content with role '${o}' can't contain '${r}' part`);e=!0}}function Et(t){var e;if(t.candidates===void 0||t.candidates.length===0)return!1;const n=(e=t.candidates[0])===null||e===void 0?void 0:e.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(const o of n.parts)if(o===void 0||Object.keys(o).length===0||o.text!==void 0&&o.text==="")return!1;return!0}/**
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
 */const Ct="SILENT_ERROR";class Re{constructor(e,n,o,s={}){this.model=n,this.params=o,this._requestOptions=s,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=e,o!=null&&o.history&&(Ae(o.history),this._history=o.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(e,n={}){var o,s,i,a,r,c;await this._sendPromise;const d=D(e),h={safetySettings:(o=this.params)===null||o===void 0?void 0:o.safetySettings,generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,tools:(i=this.params)===null||i===void 0?void 0:i.tools,toolConfig:(a=this.params)===null||a===void 0?void 0:a.toolConfig,systemInstruction:(r=this.params)===null||r===void 0?void 0:r.systemInstruction,cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,contents:[...this._history,d]},g=Object.assign(Object.assign({},this._requestOptions),n);let l;return this._sendPromise=this._sendPromise.then(()=>_t(this._apiKey,this.model,h,g)).then(u=>{var p;if(Et(u.response)){this._history.push(d);const y=Object.assign({parts:[],role:"model"},(p=u.response.candidates)===null||p===void 0?void 0:p[0].content);this._history.push(y)}else{const y=b(u.response);y&&console.warn(`sendMessage() was unsuccessful. ${y}. Inspect response object for details.`)}l=u}).catch(u=>{throw this._sendPromise=Promise.resolve(),u}),await this._sendPromise,l}async sendMessageStream(e,n={}){var o,s,i,a,r,c;await this._sendPromise;const d=D(e),h={safetySettings:(o=this.params)===null||o===void 0?void 0:o.safetySettings,generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,tools:(i=this.params)===null||i===void 0?void 0:i.tools,toolConfig:(a=this.params)===null||a===void 0?void 0:a.toolConfig,systemInstruction:(r=this.params)===null||r===void 0?void 0:r.systemInstruction,cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,contents:[...this._history,d]},g=Object.assign(Object.assign({},this._requestOptions),n),l=bt(this._apiKey,this.model,h,g);return this._sendPromise=this._sendPromise.then(()=>l).catch(u=>{throw new Error(Ct)}).then(u=>u.response).then(u=>{if(Et(u)){this._history.push(d);const p=Object.assign({},u.candidates[0].content);p.role||(p.role="model"),this._history.push(p)}else{const p=b(u);p&&console.warn(`sendMessageStream() was unsuccessful. ${p}. Inspect response object for details.`)}}).catch(u=>{u.message!==Ct&&console.error(u)}),l}}/**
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
 */async function Se(t,e,n,o){return(await k(e,A.COUNT_TOKENS,t,!1,JSON.stringify(n),o)).json()}/**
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
 */async function Ne(t,e,n,o){return(await k(e,A.EMBED_CONTENT,t,!1,JSON.stringify(n),o)).json()}async function Te(t,e,n,o){const s=n.requests.map(a=>Object.assign(Object.assign({},a),{model:e}));return(await k(e,A.BATCH_EMBED_CONTENTS,t,!1,JSON.stringify({requests:s}),o)).json()}/**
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
 */class vt{constructor(e,n,o={}){this.apiKey=e,this._requestOptions=o,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=wt(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(e,n={}){var o;const s=pt(e),i=Object.assign(Object.assign({},this._requestOptions),n);return _t(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(o=this.cachedContent)===null||o===void 0?void 0:o.name},s),i)}async generateContentStream(e,n={}){var o;const s=pt(e),i=Object.assign(Object.assign({},this._requestOptions),n);return bt(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(o=this.cachedContent)===null||o===void 0?void 0:o.name},s),i)}startChat(e){var n;return new Re(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},e),this._requestOptions)}async countTokens(e,n={}){const o=we(e,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),s=Object.assign(Object.assign({},this._requestOptions),n);return Se(this.apiKey,this.model,o,s)}async embedContent(e,n={}){const o=Oe(e),s=Object.assign(Object.assign({},this._requestOptions),n);return Ne(this.apiKey,this.model,o,s)}async batchEmbedContents(e,n={}){const o=Object.assign(Object.assign({},this._requestOptions),n);return Te(this.apiKey,this.model,e,o)}}/**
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
 */class Me{constructor(e){this.apiKey=e}getGenerativeModel(e,n){if(!e.model)throw new C("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new vt(this.apiKey,e,n)}getGenerativeModelFromCachedContent(e,n,o){if(!e.name)throw new w("Cached content must contain a `name` field.");if(!e.model)throw new w("Cached content must contain a `model` field.");const s=["model","systemInstruction"];for(const a of s)if(n!=null&&n[a]&&e[a]&&(n==null?void 0:n[a])!==e[a]){if(a==="model"){const r=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,c=e.model.startsWith("models/")?e.model.replace("models/",""):e.model;if(r===c)continue}throw new w(`Different value for "${a}" specified in modelParams (${n[a]}) and cachedContent (${e[a]})`)}const i=Object.assign(Object.assign({},n),{model:e.model,tools:e.tools,toolConfig:e.toolConfig,systemInstruction:e.systemInstruction,cachedContent:e});return new vt(this.apiKey,i,o)}}const $e="gemini-flash-latest";function De(t,e){const n=t.filter(s=>!s.error&&s.text.trim()).slice(-12);for(;n.length&&n[0].role!=="user";)n.shift();const o=[];for(const s of n){const i=o[o.length-1];i&&i.role===s.role?i.parts.push({text:s.text}):o.push({role:s.role,parts:[{text:s.text}]})}return o.length&&o[o.length-1].role==="user"&&o.pop(),o.push({role:"user",parts:[{text:e}]}),o}async function ke({apiKey:t,model:e,systemPrompt:n,history:o,question:s,onText:i}){const r=await new Me(t).getGenerativeModel({model:e}).generateContentStream({systemInstruction:n,contents:De(o,s)});let c="";for await(const d of r.stream)c+=d.text(),i(c);return c}function Le(t,e){if(t instanceof z){const n=t.message??"";if(t.status===400&&/api key/i.test(n))return"Gemini API 키가 올바르지 않아요. private/vault.json 의 geminiApiKey 를 확인해 주세요.";if(t.status===401||t.status===403)return"Gemini API 키를 쓸 권한이 없어요. 키의 사이트 제한 설정이나 사용 설정을 확인해 주세요.";if(t.status===404)return`Gemini 모델(${e})을 찾을 수 없어요. private/vault.json 의 geminiModel 을 확인해 주세요.`;if(t.status===429)return"지금은 질문이 너무 많거나 오늘 사용량을 다 썼어요. 잠시 후 다시 물어봐 주세요 🙏";if(t.status&&t.status>=500)return"Gemini 서버에 잠깐 문제가 있어요. 조금 뒤에 다시 물어봐 주세요."}return t instanceof I?"이 질문에는 답변이 차단되었어요. 다르게 물어봐 줄래요?":t instanceof TypeError?"인터넷 연결을 확인해 주세요.":"죄송합니다. 메시지 처리 중 오류가 발생했습니다."}let Ge=1;const N=jt()(t=>({messages:[],isOpen:!1,setOpen:e=>t({isOpen:e}),add:e=>{const n=Ge++;return t(o=>({messages:[...o.messages,{...e,id:n}]})),n},update:(e,n)=>t(o=>({messages:o.messages.map(s=>s.id===e?{...s,...n}:s)})),clear:()=>t({messages:[],isOpen:!1})}));Y.subscribe((t,e)=>{e.status==="authenticated"&&t.status!=="authenticated"&&(N.getState().clear(),Pt())});const je=v.lazy(()=>Ut(()=>import("./ChatMarkdown-DzPovU-R.js"),__vite__mapDeps([0,1,2,3]))),Ot=F`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`,It=F`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Ue=F`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.92);
  }
  100% {
    transform: scale(1);
  }
`,At=m("div",{target:"e1hy6urk14"})(`position:absolute;width:100%;height:100%;border-radius:50%;background:radial-gradient(
    closest-side,
    #8e44ad,
    #3498db,
    #e74c3c,
    #f1c40f,
    #2ecc71
  );background-size:400% 400%;animation:`,Ot," 20s ease infinite,",It," 10s linear infinite;opacity:1;transition:opacity 0.3s ease-in-out;z-index:1;box-shadow:0 0 20px rgba(0, 0, 0, 1);"),Rt=m("div",{target:"e1hy6urk13"})(`position:absolute;width:100%;height:100%;border-radius:50%;background:radial-gradient(
    #8e44ad,
    #3498db,
    #e74c3c,
    #f1c40f,
    #2ecc71
  );background-size:400% 400%;animation:`,Ot," 20s ease infinite,",It," 10s linear infinite;opacity:0;transition:opacity 0.3s ease-in-out;z-index:1;"),Fe=m("div",{target:"e1hy6urk12"})("position:fixed;bottom:30px;right:30px;width:60px;height:60px;animation:",t=>t.isAnimating?Ue:"none"," 0.3s ease-in-out;border-radius:50%;background-color:#ffffff;box-shadow:3px 14px 20px rgba(0, 0, 0, 0.4);cursor:pointer;display:flex;align-items:center;justify-content:center;overflow:hidden;z-index:1000;transition:background-color 0.3s ease,box-shadow 0.3s ease;user-select:none;-webkit-tap-highlight-color:transparent;&:hover{background-color:#f5f5f5;box-shadow:0 8px 25px rgba(0, 0, 0, 0.15);",Rt,"{opacity:1;}",At,"{opacity:0;}}@media (max-width: 768px){width:60px;height:60px;bottom:50px;right:30px;}"),He=m("div",{target:"e1hy6urk11"})("padding:10px;position:fixed;bottom:30px;right:100px;width:min(1000px, calc(100vw - 130px));height:350px;max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);box-sizing:border-box;background-color:#ffffff;border-radius:15px;box-shadow:0 10px 30px rgba(0, 0, 0, 0.2);display:flex;flex-direction:column;overflow:hidden;z-index:999;transform-origin:bottom right;opacity:",t=>t.isOpen?1:0,";visibility:",t=>t.isOpen?"visible":"hidden",";pointer-events:",t=>t.isOpen?"auto":"none",";transform:",t=>t.isOpen?"scale(1) translateY(0)":"scale(0.1) translateY(20px)",";transition:all 0.3s ease-in-out;@media (max-width: 768px){width:85%;right:20px;bottom:150px;height:400px;max-height:calc(100vh - 220px);max-height:calc(100dvh - 220px);}"),Ke=m("div",{target:"e1hy6urk10"})({name:"1ijspca",styles:"flex-grow:1;overflow-y:auto;padding:15px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain"}),Ye=m("div",{shouldForwardProp:t=>t!=="from"&&t!=="isError",target:"e1hy6urk9"})("padding:10px 15px;border-radius:18px;max-width:80%;word-wrap:break-word;white-space:",t=>t.from==="user"?"pre-wrap":"normal",";font-size:14px;line-height:1.5;align-self:",t=>t.from==="user"?"flex-end":"flex-start",";background-color:",t=>t.from==="user"?"#3498db":t.isError?"#fdecea":"#e9ecef",";color:",t=>t.from==="user"?"#ffffff":t.isError?"#b23b3b":"#333333",";p{margin:0;}p+p,ul,ol{margin-top:6px;}ul,ol{margin-bottom:0;padding-left:1.2em;}a{color:#8e44ad;font-weight:bold;text-decoration:underline;}@media (max-width: 768px){font-size:15px;}"),Be=m("div",{target:"e1hy6urk8"})({name:"1o4lepk",styles:"margin:auto 0;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:15px;color:#555;text-align:center;word-break:keep-all"}),Pe=m("div",{target:"e1hy6urk7"})({name:"58n5c0",styles:"display:flex;flex-wrap:wrap;justify-content:center;gap:8px"}),qe=m("button",{target:"e1hy6urk6"})({name:"1iiax3e",styles:"padding:7px 12px;border-radius:999px;border:1px solid #d9c2ea;background:#faf5ff;color:#6c3483;font-size:13px;cursor:pointer;word-break:keep-all;&:hover{background:#f1e4fb;}"}),yt=m("div",{target:"e1hy6urk5"})({name:"93glph",styles:"margin:auto;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:15px;color:#555;text-align:center;word-break:keep-all"}),ze=m("form",{target:"e1hy6urk4"})({name:"1qyrjl1",styles:"display:flex;padding-top:10px;border-top:1px solid #e0e0e0;opacity:1;@media (max-width: 768px){padding:10px;}"}),Ve=m("div",{target:"e1hy6urk3"})({name:"1itctmy",styles:"position:relative;flex:1;display:flex;align-items:center"}),We=m("input",{target:"e1hy6urk2"})({name:"1oshuz",styles:"flex-grow:1;min-width:0;border-radius:20px;padding:10px 56px 10px 15px;font-size:14px;border:1px solid #ddd;background:#fff;color:#222;&:focus{outline:none;border-color:transparent;box-shadow:0 0 0 2px rgba(52, 152, 219, 0.2);}@media (max-width: 768px),(pointer: coarse){font-size:16px;}"}),Je=m("button",{target:"e1hy6urk1"})({name:"14raqcq",styles:"position:absolute;right:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(45deg, #e0f3ffff, #8e44ad);border:none;color:white;width:40px;height:25px;border-radius:100px;font-size:14px;cursor:pointer;&:hover{background:linear-gradient(45deg, #e0f3ffff, #8e44ad);}&:disabled{background-color:#bdc3c7;cursor:not-allowed;opacity:0.6;}"}),Xe=m(Yt,{target:"e1hy6urk0"})({name:"131g6r4",styles:"color:#285353ff;width:16px;height:16px;pointer-events:none"}),an=()=>{const t=Ft(),e=Y(f=>f.status),n=Y(f=>f.content),o=n==null?void 0:n.geminiApiKey,s=(n==null?void 0:n.geminiModel)||$e,i=e==="authenticated"&&!!o,a=N(f=>f.messages),r=N(f=>f.isOpen),{add:c,update:d,setOpen:h}=N.getState(),[g,l]=v.useState(null),[u,p]=v.useState(!1),[y,H]=v.useState(""),[L,W]=v.useState(!1),G=v.useRef(null);v.useEffect(()=>{if(!r||e!=="authenticated"||g)return;let f=!0;return Z().then(R=>{f&&l(R??tt(n))}),()=>{f=!1}},[r,e,g,n]),v.useEffect(()=>{e!=="authenticated"&&(l(null),H(""))},[e]),v.useEffect(()=>{G.current&&(G.current.scrollTop=G.current.scrollHeight)},[a,r]);const St=v.useMemo(()=>ne(g??[]),[g]),Nt=()=>{h(!N.getState().isOpen),p(!0)},Tt=()=>{p(!1)},Mt=f=>t(f),J=async f=>{var Q;const R=f.trim();if(!R||L||!i||!o)return;const X=N.getState().messages,Dt=((Q=[...X].reverse().find(S=>S.role==="user"))==null?void 0:Q.text)??"";c({role:"user",text:R}),H(""),W(!0);const K=c({role:"model",text:""});try{const S=g??await Z()??tt(n),kt=ee({entries:S,content:n,question:R,previousQuestion:Dt});(await ke({apiKey:o,model:s,systemPrompt:kt,history:X,question:R,onText:Lt=>d(K,{text:Lt})})).trim()||d(K,{text:"음… 뭐라고 답해야 할지 모르겠어요. 다시 물어봐 줄래요?",error:!0})}catch(S){console.error("Gemini API call failed:",S),d(K,{text:Le(S,s),error:!0})}finally{W(!1)}},$t=f=>{f.preventDefault(),J(y)};return O(Ht,{children:[O(Fe,{onClick:Nt,isAnimating:u,onAnimationEnd:Tt,role:"button","aria-label":"쑤챔이와 대화하기",children:[E(At,{}),E(Rt,{})]}),O(He,{isOpen:r,"aria-hidden":!r,children:[E(Ke,{ref:G,"aria-live":"polite",children:e!=="authenticated"?E(yt,{children:"로그인하면 쑤챔이와 대화할 수 있어요 💕"}):o?a.length===0?O(Be,{children:[O("span",{children:["안녕! 나는 쑤챔이야 💕",E("br",{}),"우리가 남긴 데이트·여행 기록을 기억하고 있어. 뭐든 물어봐!"]}),E(Pe,{children:St.map(f=>E(qe,{type:"button",onClick:()=>void J(f),disabled:L,children:f},f))})]}):a.map(f=>E(Ye,{from:f.role,isError:f.error,children:f.role==="user"||f.error?f.text:f.text?E(v.Suspense,{fallback:f.text,children:E(je,{text:f.text,onNavigate:Mt})}):"생각 중..."},f.id)):E(yt,{children:"Gemini API 키가 아직 설정되지 않았어요. (private/vault.json 의 geminiApiKey)"})}),E(ze,{onSubmit:$t,children:O(Ve,{children:[E(We,{type:"text",value:y,onChange:f=>H(f.target.value),placeholder:i?"우리 추억에 대해 물어보세요...":"로그인 후 이용할 수 있어요",disabled:L||!i,enterKeyHint:"send","aria-label":"쑤챔이에게 보낼 메시지"}),E(Je,{type:"submit","aria-label":"보내기",disabled:L||!i||!y.trim(),children:E(Xe,{size:16})})]})})]})]})},Qe=F`
  to { transform: rotateY(360deg); }
`,Ze=m("div",{target:"eyo9ag92"})("position:relative;height:50vmin;width:25vmin;transform-style:preserve-3d;animation:",Qe," 2s infinite linear;@media (max-width: 768px){height:50vmin;width:25vmin;}"),tn=m("div",{target:"eyo9ag91"})({name:"1z0urus",styles:"position:absolute;top:-2vmin;left:50%;transform:translateX(-50%);font-size:3vmin;color:gold;text-shadow:0 0 10px gold;z-index:10"}),en=m("div",{target:"eyo9ag90"})({name:"kzm217",styles:"position:absolute;height:1vmin;left:50%;width:1vmin;border-radius:50%;background-color:white;box-shadow:0 0 5px white;bottom:calc(var(--y) * 0.98%);transform:translate(-50%, 50%) rotateY(calc(var(--rotate) * 1deg)) translateZ(calc((100 - var(--y)) * 0.15vmin));&:nth-child(even){background-color:#ff3333;box-shadow:0 0 5px #ff3333;}"}),rn=({count:t=50})=>{const e=Array.from({length:t}).map((n,o)=>{const s=o/t*100,i=s*15;return{id:o,y:s,rotate:i}});return O(Ze,{children:[E(tn,{children:"★"}),e.map(n=>E(en,{style:{"--y":n.y,"--rotate":n.rotate}},n.id))]})};export{rn as C,an as G};
