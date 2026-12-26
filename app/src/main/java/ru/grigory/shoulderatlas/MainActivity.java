package ru.grigory.shoulderatlas;

import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.content.Intent;
import android.net.Uri;
import android.graphics.Color;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import android.webkit.*;
import java.io.*;
import java.util.Collections;

public class MainActivity extends Activity {
 private static final String HOST="appassets.androidplatform.net";
 private WebView web;
 private static final int CT_FILE=429;
 private ValueCallback<Uri[]> ctPicker;
 private void finishPicker(Uri uri){
  ValueCallback<Uri[]> pending=ctPicker;
  ctPicker=null;
  if(pending!=null)pending.onReceiveValue(uri==null?null:new Uri[]{uri});
 }
 @Override protected void onActivityResult(int requestCode,int resultCode,Intent data){
  super.onActivityResult(requestCode,resultCode,data);
  if(requestCode!=CT_FILE)return;
  Uri uri=resultCode==RESULT_OK&&data!=null?data.getData():null;
  finishPicker(uri!=null&&"content".equals(uri.getScheme())?uri:null);
 }
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  FrameLayout frame=new FrameLayout(this);frame.setBackgroundColor(Color.rgb(16,23,31));
  if(Build.VERSION.SDK_INT>=30){getWindow().setDecorFitsSystemWindows(false);frame.setOnApplyWindowInsetsListener((v,insets)->{android.graphics.Insets s=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout());v.setPadding(s.left,s.top,s.right,s.bottom);return insets;});}
  web=new WebView(this);web.setBackgroundColor(Color.rgb(16,23,31));frame.addView(web,new FrameLayout.LayoutParams(-1,-1));setContentView(frame);
  WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);s.setSupportMultipleWindows(false);s.setMediaPlaybackRequiresUserGesture(true);
  web.addJavascriptInterface(new Object(){@JavascriptInterface public void setImmersive(boolean enabled){runOnUiThread(()->{if(Build.VERSION.SDK_INT>=30){android.view.WindowInsetsController c=getWindow().getInsetsController();if(c!=null){c.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);if(enabled)c.hide(WindowInsets.Type.systemBars());else c.show(WindowInsets.Type.systemBars());}}else{getWindow().getDecorView().setSystemUiVisibility(enabled?5894:0);}});}},"AtlasNative");
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
    String url=view.getUrl();
    if(url==null||!url.split("[?#]",2)[0].equals("https://"+HOST+"/assets/ct6.html"))return false;
    if(ctPicker!=null){callback.onReceiveValue(null);return true;}
    ctPicker=callback;
    Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT);
    i.addCategory(Intent.CATEGORY_OPENABLE);
    i.setType("*/*");
    i.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/zip","application/x-zip-compressed","application/octet-stream"});
    try{startActivityForResult(i,CT_FILE);}
    catch(android.content.ActivityNotFoundException e){finishPicker(null);}
    return true;
   }
  });
  final ImageAssets assets=new ImageAssets(getAssets()::open);
  web.setWebViewClient(new WebViewClient(){
   @Override public void onPageFinished(WebView view,String url){
    super.onPageFinished(view,url);
    if(url!=null&&url.startsWith("https://"+HOST+"/assets/")&&!url.startsWith("https://"+HOST+"/assets/ct6.html")){
     view.evaluateJavascript("if(location.origin==='https://"+HOST+"' && !document.getElementById('atlasSourceStyle')){import('/assets/atlas-references.js')}",null);
    }
   }
   @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){
    Uri u=request.getUrl();
    if(!"https".equals(u.getScheme())||!HOST.equals(u.getHost()))return blocked();
    String path=u.getPath();if(path==null||!path.startsWith("/assets/")||path.contains("..")||path.contains("\\"))return blocked();
    String file=path.substring(8);String mime=file.endsWith(".js")?"text/javascript":file.endsWith(".css")?"text/css":file.endsWith(".html")?"text/html":file.endsWith(".png")?"image/png":file.endsWith(".jpg")?"image/jpeg":file.endsWith(".webp")?"image/webp":file.endsWith(".svg")?"image/svg+xml":file.endsWith(".json")?"application/json":"text/plain";
    try{return new WebResourceResponse(mime,"UTF-8",200,"OK",Collections.singletonMap("Cache-Control","no-cache"),assets.open(file));}catch(IOException e){return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
   }
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
    Uri u=r.getUrl();if("https".equals(u.getScheme())&&HOST.equals(u.getHost()))return false;
    if(r.isForMainFrame()&&"https".equals(u.getScheme()))try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(android.content.ActivityNotFoundException ignored){}
    return true;
   }
  });
  web.loadUrl("https://"+HOST+"/assets/index.html");
 }
 private WebResourceResponse blocked(){return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
 @Override public void onBackPressed(){
  // During page startup the navigation module may not have installed its handler yet.
  web.evaluateJavascript("(()=>{if(typeof window.consumeAtlasBack==='function')return window.consumeAtlasBack();const d=document.querySelector('dialog[open]');if(d){d.close();return true;}return !!window.exitAtlasFullscreen?.();})()",
   value->{if(!"true".equals(value)){if(web.canGoBack())web.goBack();else finish();}});
 }
 @Override protected void onPause(){web.onPause();web.pauseTimers();super.onPause();}
 @Override protected void onResume(){super.onResume();if(web!=null){web.onResume();web.resumeTimers();}}
 @Override protected void onDestroy(){if(web!=null){web.stopLoading();web.destroy();}super.onDestroy();}
}
