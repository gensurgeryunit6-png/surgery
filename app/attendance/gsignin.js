/* Sign in with Google (Google Identity Services). Calls onCredential(idToken).
   Google's own popup lets the user pick any account signed in on the device. */
function igmcriGoogleButton(el,onCredential,onUnavailable){
  var id=(window.IGMCRI_CONFIG&&window.IGMCRI_CONFIG.googleClientId)||'';
  if(!id){if(onUnavailable)onUnavailable('not_configured');return;}
  function go(){try{google.accounts.id.initialize({client_id:id,callback:function(r){onCredential(r.credential);},auto_select:false,cancel_on_tap_outside:true,ux_mode:'popup',itp_support:true});
    google.accounts.id.renderButton(el,{theme:'filled_blue',size:'large',text:'signin_with',shape:'pill',logo_alignment:'left',width:Math.min(360,Math.max(220,el.clientWidth||300))});}catch(e){if(onUnavailable)onUnavailable('error');}}
  if(window.google&&google.accounts&&google.accounts.id){go();return;}
  var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=go;s.onerror=function(){if(onUnavailable)onUnavailable('blocked');};document.head.appendChild(s);
}
/* Call on sign-out so Google does not silently reuse the last account. */
function igmcriGoogleSignOut(){try{if(window.google&&google.accounts&&google.accounts.id)google.accounts.id.disableAutoSelect();}catch(e){}}
