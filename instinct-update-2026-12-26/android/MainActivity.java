package com.ufuq.school.recoverytest;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintManager;
import android.webkit.JsPromptResult;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class MainActivity extends Activity {
    static final String HOST="appassets.androidplatform.net";
    static final String START="https://"+HOST+"/index.html";
    static final Pattern PATH=Pattern.compile("[A-Za-z0-9][A-Za-z0-9_.-]*(?:/[A-Za-z0-9][A-Za-z0-9_.-]*)*");
    static final Pattern RANGE=Pattern.compile("bytes=(\\d+)-(\\d*)");
    static final Pattern AUDIO=Pattern.compile("p[1-6]-lesson\\.mp3");
    static final int SAVE=171;
    WebView web;
    String pending;

    boolean local(Uri u) { return u!=null && "https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPort()==-1; }
    @Override public void onCreate(Bundle bundle) {
        super.onCreate(bundle);
        getWindow().setStatusBarColor(0xff195440);getWindow().setNavigationBarColor(0xff173d31);
        web=new WebView(this);setContentView(web);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.getSettings().setJavaScriptCanOpenWindowsAutomatically(false);
        web.getSettings().setSupportMultipleWindows(false);
        web.getSettings().setUserAgentString(web.getSettings().getUserAgentString()+" UfuqAndroid/1.0");
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req){
                final Uri uri=req.getUrl();if(local(uri))return false;
                if(req.isForMainFrame()&&req.hasGesture()&&"https".equals(uri.getScheme())){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(ActivityNotFoundException e){notice("لا يوجد متصفح لفتح الرابط.");}
                }return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){return response(req);}
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onJsPrompt(WebView v,String url,String action,String value,JsPromptResult result){
                result.cancel();if(!local(Uri.parse(url)))return true;
                if("ufuq-save-audio-v1".equals(action)&&value!=null&&AUDIO.matcher(value).matches()&&pending==null){
                    final Intent pick=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("audio/mpeg").putExtra(Intent.EXTRA_TITLE,"Ufuq-"+value);
                    try{pending=value;startActivityForResult(pick,SAVE);}catch(ActivityNotFoundException e){pending=null;notice("تعذّر فتح نافذة الحفظ.");}
                }else if("ufuq-local-print-v1".equals(action)){
                    final PrintManager pm=(PrintManager)getSystemService(PRINT_SERVICE);
                    try{pm.print("Ufuq",v.createPrintDocumentAdapter("Ufuq"),null);}catch(RuntimeException e){notice("تعذّر فتح الطباعة على هذا الجهاز.");}
                }
                return true;
            }
        });
        if(bundle!=null)pending=bundle.getString("audio-pending");
        if(bundle==null||web.restoreState(bundle)==null)web.loadUrl(START);
    }
    @Override protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);web.saveState(b);b.putString("audio-pending",pending);}
    @Override protected void onActivityResult(int req,int result,Intent data){
        super.onActivityResult(req,result,data);if(req!=SAVE)return;
        final String name=pending;pending=null;if(name==null||!AUDIO.matcher(name).matches()||result!=RESULT_OK||data==null||data.getData()==null)return;
        try(InputStream in=getAssets().open("audio/"+name); OutputStream out=getContentResolver().openOutputStream(data.getData())){
            if(out==null)throw new IOException();copy(in,out);notice("حُفظ الدرس الصوتي.");
        }catch(IOException|SecurityException e){notice("تعذّر حفظ الملف الصوتي.");}
    }
    @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else super.onBackPressed();}
    void notice(String s){Toast.makeText(this,s,Toast.LENGTH_SHORT).show();}
    static void copy(InputStream i,OutputStream o)throws IOException{byte[] b=new byte[8192];int n;while((n=i.read(b))!=-1)o.write(b,0,n);}
    static WebResourceResponse deny(int code,String s){return new WebResourceResponse("text/plain","UTF-8",code,s,new HashMap<>(),new ByteArrayInputStream(new byte[0]));}
    WebResourceResponse response(WebResourceRequest req){
        final Uri uri=req.getUrl();if(!"GET".equals(req.getMethod())||!local(uri))return deny(403,"Forbidden");
        String path=uri.getPath();if(path==null||path.equals("/"))path="index.html";else path=path.substring(1);
        if(!PATH.matcher(path).matches()||path.contains(".."))return deny(404,"Not Found");
        final Map<String,String> heads=new HashMap<>();heads.put("X-Content-Type-Options","nosniff");
        final String mime=type(path);
        if("text/html".equals(mime))heads.put("Content-Security-Policy","default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'");
        try{
            if("audio/mpeg".equals(mime)){
                heads.put("Accept-Ranges","bytes");String range=null;for(Map.Entry<String,String> e:req.getRequestHeaders().entrySet())if("range".equalsIgnoreCase(e.getKey()))range=e.getValue();
                if(range!=null){
                    try(InputStream in=getAssets().open(path);ByteArrayOutputStream out=new ByteArrayOutputStream()){
                        copy(in,out);final byte[] bytes=out.toByteArray(); final Matcher m=RANGE.matcher(range);if(!m.matches())return deny(416,"Range Not Satisfiable");
                        final long start=Long.parseLong(m.group(1)),end=m.group(2).isEmpty()?bytes.length-1:Math.min(Long.parseLong(m.group(2)),bytes.length-1);
                        if(start>end||start>=bytes.length)return deny(416,"Range Not Satisfiable");
                        final int length=(int)(end-start+1);heads.put("Content-Range","bytes "+start+"-"+end+"/"+bytes.length);heads.put("Content-Length",Integer.toString(length));
                        return new WebResourceResponse(mime,null,206,"Partial Content",heads,new ByteArrayInputStream(bytes,(int)start,length));
                    }
                }
            }
            return new WebResourceResponse(mime,mime.startsWith("text/")||path.endsWith(".js")?"UTF-8":null,200,"OK",heads,getAssets().open(path));
        }catch(IOException|NumberFormatException e){return deny(404,"Not Found");}
    }
    static String type(String p){if(p.endsWith(".html"))return "text/html";if(p.endsWith(".css"))return "text/css";if(p.endsWith(".js"))return "application/javascript";if(p.endsWith(".mp3"))return "audio/mpeg";if(p.endsWith(".svg"))return "image/svg+xml";if(p.endsWith(".woff2"))return "font/woff2";return "text/plain";}
}
