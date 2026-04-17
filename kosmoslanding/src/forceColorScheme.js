// Script to disable any styles that rely on prefers-color-scheme
// It removes @media rules that reference prefers-color-scheme from same-origin stylesheets.

export function disablePrefersColorSchemeRules({retry=3, interval=250} = {}){
  function sweep(){
    for(const sheet of Array.from(document.styleSheets)){
      try{
        const rules = sheet.cssRules;
        for(let i = rules.length - 1; i >= 0; i--){
          const rule = rules[i];
          if(rule.type === CSSRule.MEDIA_RULE){
            const mediaText = rule.conditionText || (rule.media && rule.media.mediaText) || '';
            if(/prefers-color-scheme/.test(mediaText)){
              try{ sheet.deleteRule(i); }catch(e){}
            }
          }
        }
      }catch(e){
        // Could be cross-origin stylesheet; ignore
      }
    }
    // Set an explicit color-scheme declaration on root to prefer light UI components
    try{ document.documentElement.style.setProperty('color-scheme','light'); }catch(e){}
    document.documentElement.setAttribute('data-forced-color-scheme','light');
  }

  // First attempt now
  sweep();

  // Retry a few times in case stylesheets load later
  let attempts = 0;
  const id = setInterval(()=>{
    attempts++;
    sweep();
    if(attempts >= retry) clearInterval(id);
  }, interval);
}

// Also provide an auto-run default
export default function autoDisable(){
  if(typeof window !== 'undefined'){
    if(document.readyState === 'complete' || document.readyState === 'interactive'){
      disablePrefersColorSchemeRules();
    } else {
      window.addEventListener('DOMContentLoaded', ()=> disablePrefersColorSchemeRules());
    }
  }
}
