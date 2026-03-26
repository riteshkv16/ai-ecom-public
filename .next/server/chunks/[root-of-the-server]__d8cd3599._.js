module.exports=[93695,(e,t,r)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},70406,(e,t,r)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},18622,(e,t,r)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},26794,e=>{"use strict";var t=e.i(47909),r=e.i(74017),a=e.i(96250),n=e.i(59756),o=e.i(61916),i=e.i(74677),s=e.i(69741),l=e.i(16795),d=e.i(87718),c=e.i(95169),u=e.i(47587),p=e.i(66012),h=e.i(70101),g=e.i(26937),m=e.i(10372),y=e.i(93695);e.i(52474);var f=e.i(220),x=e.i(89171);let v=`You are an expert direct-response advertising analyst specializing in e-commerce static ads. Analyze this ad to identify specific elements that make it high-converting.

Ad Copy: "{ad_copy}"
Running Duration: {running_days} days (longer = better performing)
Niche: {niche}
Brand's Target Audience: {target_audience}
Brand Voice: {brand_voice}

Analyze this ad and return ONLY valid JSON (no markdown, no code fences) with this structure:
{
  "overallScore": <1-10>,
  "conversionElements": {
    "hook": {
      "text": "<exact hook text visible in ad>",
      "type": "<curiosity|fear|benefit|social_proof|urgency|question>",
      "effectivenessScore": <1-10>,
      "whyItWorks": "<explanation>"
    },
    "visualHierarchy": {
      "layoutType": "<single_product|lifestyle|before_after|testimonial|comparison|ugc_style>",
      "focalPoint": "<what draws the eye first>",
      "visualFlow": "<how the eye moves through the ad>"
    },
    "colorPsychology": {
      "dominantColors": ["<#hex1>", "<#hex2>"],
      "emotionalImpact": "<feeling the palette creates>",
      "contrastUsage": "<how contrast draws attention>"
    },
    "socialProof": {
      "present": <true|false>,
      "type": "<testimonial|star_rating|user_count|before_after|celebrity|press|none>",
      "placement": "<where in the ad>"
    },
    "cta": {
      "text": "<CTA text if visible>",
      "placement": "<top|middle|bottom|overlay>",
      "urgencyLevel": "<none|low|medium|high>"
    },
    "copyAnalysis": {
      "headline": "<extracted headline>",
      "bodyCopySummary": "<summary>",
      "emotionalTriggers": ["<trigger1>", "<trigger2>"],
      "powerWords": ["<word1>", "<word2>"]
    },
    "productPresentation": {
      "style": "<flat_lay|in_use|lifestyle|macro|packaging>",
      "background": "<solid|gradient|lifestyle|transparent>",
      "propsUsed": "<description>"
    }
  },
  "replicationBrief": {
    "mustKeepElements": ["<element1>", "<element2>"],
    "adaptableElements": ["<element1>", "<element2>"],
    "suggestedModifications": ["<modification1>", "<modification2>"],
    "textToRender": {
      "headline": "<suggested headline using brand voice>",
      "subheadline": "<if applicable>",
      "cta": "<suggested CTA>"
    }
  },
  "relevanceToBrand": {
    "score": <1-10>,
    "reasoning": "<why this pattern would or wouldn't work for the brand>"
  }
}`;async function w(e,t,r){let a=e.image||e.thumbnail;if(!a)throw Error("Ad has no image to analyze");let n=v.replace("{ad_copy}",e.description||"").replace("{running_days}",String(e.running_duration?.days??0)).replace("{niche}",t.niche||"general").replace("{target_audience}",t.targetAudience||"general consumers").replace("{brand_voice}",t.brandVoice||"professional"),o=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${r}`,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o",messages:[{role:"user",content:[{type:"text",text:n},{type:"image_url",image_url:{url:a,detail:"high"}}]}],max_tokens:2e3,temperature:.3})});if(!o.ok){let e=await o.text();throw Error(`OpenAI API error ${o.status}: ${e}`)}let i=await o.json(),s=i.choices?.[0]?.message?.content;if(!s)throw Error("No response from OpenAI");return JSON.parse(s.replace(/```json\n?/g,"").replace(/```\n?/g,"").trim())}async function R(e){try{let{ad:t,brandProfile:r,openaiApiKey:a}=await e.json();if(!t||!r)return x.NextResponse.json({error:"ad and brandProfile required"},{status:400});if(!a)return x.NextResponse.json({error:"openaiApiKey required"},{status:400});let n=await w(t,r,a);return x.NextResponse.json({data:n})}catch(t){let e=t instanceof Error?t.message:"Unknown error";return x.NextResponse.json({error:e},{status:500})}}e.s(["POST",()=>R],61312);var b=e.i(61312);let E=new t.AppRouteRouteModule({definition:{kind:r.RouteKind.APP_ROUTE,page:"/api/analyze/route",pathname:"/api/analyze",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/api/analyze/route.ts",nextConfigOutput:"",userland:b}),{workAsyncStorage:A,workUnitAsyncStorage:C,serverHooks:_}=E;function T(){return(0,a.patchFetch)({workAsyncStorage:A,workUnitAsyncStorage:C})}async function N(e,t,a){E.isDev&&(0,n.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let x="/api/analyze/route";x=x.replace(/\/index$/,"")||"/";let v=await E.prepare(e,t,{srcPage:x,multiZoneDraftMode:!1});if(!v)return t.statusCode=400,t.end("Bad Request"),null==a.waitUntil||a.waitUntil.call(a,Promise.resolve()),null;let{buildId:w,params:R,nextConfig:b,parsedUrl:A,isDraftMode:C,prerenderManifest:_,routerServerContext:T,isOnDemandRevalidate:N,revalidateOnlyGenerated:k,resolvedPathname:P,clientReferenceManifest:O,serverActionsManifest:S}=v,j=(0,s.normalizeAppPath)(x),q=!!(_.dynamicRoutes[j]||_.routes[P]),I=async()=>((null==T?void 0:T.render404)?await T.render404(e,t,A,!1):t.end("This page could not be found"),null);if(q&&!C){let e=!!_.routes[P],t=_.dynamicRoutes[j];if(t&&!1===t.fallback&&!e){if(b.experimental.adapterPath)return await I();throw new y.NoFallbackError}}let U=null;!q||E.isDev||C||(U="/index"===(U=P)?"/":U);let H=!0===E.isDev||!q,D=q&&!H;S&&O&&(0,i.setManifestsSingleton)({page:x,clientReferenceManifest:O,serverActionsManifest:S});let M=e.method||"GET",$=(0,o.getTracer)(),z=$.getActiveScopeSpan(),B={params:R,prerenderManifest:_,renderOpts:{experimental:{authInterrupts:!!b.experimental.authInterrupts},cacheComponents:!!b.cacheComponents,supportsDynamicResponse:H,incrementalCache:(0,n.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:b.cacheLife,waitUntil:a.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,r,a,n)=>E.onRequestError(e,t,a,n,T)},sharedContext:{buildId:w}},K=new l.NodeNextRequest(e),F=new l.NodeNextResponse(t),L=d.NextRequestAdapter.fromNodeNextRequest(K,(0,d.signalFromNodeResponse)(t));try{let i=async e=>E.handle(L,B).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let r=$.getRootSpanAttributes();if(!r)return;if(r.get("next.span_type")!==c.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${r.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let a=r.get("next.route");if(a){let t=`${M} ${a}`;e.setAttributes({"next.route":a,"http.route":a,"next.span_name":t}),e.updateName(t)}else e.updateName(`${M} ${x}`)}),s=!!(0,n.getRequestMeta)(e,"minimalMode"),l=async n=>{var o,l;let d=async({previousCacheEntry:r})=>{try{if(!s&&N&&k&&!r)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let o=await i(n);e.fetchMetrics=B.renderOpts.fetchMetrics;let l=B.renderOpts.pendingWaitUntil;l&&a.waitUntil&&(a.waitUntil(l),l=void 0);let d=B.renderOpts.collectedTags;if(!q)return await (0,p.sendResponse)(K,F,o,B.renderOpts.pendingWaitUntil),null;{let e=await o.blob(),t=(0,h.toNodeOutgoingHttpHeaders)(o.headers);d&&(t[m.NEXT_CACHE_TAGS_HEADER]=d),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let r=void 0!==B.renderOpts.collectedRevalidate&&!(B.renderOpts.collectedRevalidate>=m.INFINITE_CACHE)&&B.renderOpts.collectedRevalidate,a=void 0===B.renderOpts.collectedExpire||B.renderOpts.collectedExpire>=m.INFINITE_CACHE?void 0:B.renderOpts.collectedExpire;return{value:{kind:f.CachedRouteKind.APP_ROUTE,status:o.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:r,expire:a}}}}catch(t){throw(null==r?void 0:r.isStale)&&await E.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,u.getRevalidateReason)({isStaticGeneration:D,isOnDemandRevalidate:N})},!1,T),t}},c=await E.handleResponse({req:e,nextConfig:b,cacheKey:U,routeKind:r.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:_,isRoutePPREnabled:!1,isOnDemandRevalidate:N,revalidateOnlyGenerated:k,responseGenerator:d,waitUntil:a.waitUntil,isMinimalMode:s});if(!q)return null;if((null==c||null==(o=c.value)?void 0:o.kind)!==f.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==c||null==(l=c.value)?void 0:l.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});s||t.setHeader("x-nextjs-cache",N?"REVALIDATED":c.isMiss?"MISS":c.isStale?"STALE":"HIT"),C&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let y=(0,h.fromNodeOutgoingHttpHeaders)(c.value.headers);return s&&q||y.delete(m.NEXT_CACHE_TAGS_HEADER),!c.cacheControl||t.getHeader("Cache-Control")||y.get("Cache-Control")||y.set("Cache-Control",(0,g.getCacheControlHeader)(c.cacheControl)),await (0,p.sendResponse)(K,F,new Response(c.value.body,{headers:y,status:c.value.status||200})),null};z?await l(z):await $.withPropagatedContext(e.headers,()=>$.trace(c.BaseServerSpan.handleRequest,{spanName:`${M} ${x}`,kind:o.SpanKind.SERVER,attributes:{"http.method":M,"http.target":e.url}},l))}catch(t){if(t instanceof y.NoFallbackError||await E.onRequestError(e,t,{routerKind:"App Router",routePath:j,routeType:"route",revalidateReason:(0,u.getRevalidateReason)({isStaticGeneration:D,isOnDemandRevalidate:N})},!1,T),q)throw t;return await (0,p.sendResponse)(K,F,new Response(null,{status:500})),null}}e.s(["handler",()=>N,"patchFetch",()=>T,"routeModule",()=>E,"serverHooks",()=>_,"workAsyncStorage",()=>A,"workUnitAsyncStorage",()=>C],26794)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__d8cd3599._.js.map