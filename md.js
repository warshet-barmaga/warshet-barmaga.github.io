function mdEsc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function mdInline(s){
  var codes=[];
  s=s.replace(/`([^`]+)`/g,function(_,c){codes.push(c);return '\u0000'+(codes.length-1)+'\u0000';});
  s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,'<img src="$2" alt="$1" loading="lazy">');
  s=s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,function(_,t,u){
    var ext=/^https?:/i.test(u);
    return '<a href="'+u+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+t+'</a>';
  });
  s=s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g,function(_,p,u){
    return p+'<a href="'+u+'" target="_blank" rel="noopener">'+u+'</a>';
  });
  s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  s=s.replace(/(^|[^*])\*([^*]+)\*/g,'$1<em>$2</em>');
  s=s.replace(/\u0000(\d+)\u0000/g,function(_,i){return '<code>'+codes[+i]+'</code>';});
  return s;
}
function mdToHtml(src){
  var lines=mdEsc(src).split(/\r?\n/),out=[],para=[],i=0;
  function flush(){if(para.length){out.push('<p dir="auto">'+mdInline(para.join(' '))+'</p>');para=[];}}
  while(i<lines.length){
    var L=lines[i];
    if(/^\s*```/.test(L)){
      flush();var buf=[],lang=L.replace(/^\s*```/,'').trim();i++;
      while(i<lines.length&&!/^\s*```/.test(lines[i])){buf.push(lines[i]);i++;}
      i++;out.push('<pre dir="ltr"><code'+(lang?' class="lang-'+lang+'"':'')+'>'+buf.join('\n')+'</code></pre>');continue;
    }
    if(/^\s*$/.test(L)){flush();i++;continue;}
    var h=L.match(/^(#{1,6})\s+(.*)$/);
    if(h){flush();var lv=h[1].length;out.push('<h'+lv+' dir="auto">'+mdInline(h[2].trim())+'</h'+lv+'>');i++;continue;}
    if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(L)){flush();out.push('<hr>');i++;continue;}
    if(/^\s*[-*+]\s+/.test(L)){
      flush();var it=[];
      while(i<lines.length&&/^\s*[-*+]\s+/.test(lines[i])){it.push('<li dir="auto">'+mdInline(lines[i].replace(/^\s*[-*+]\s+/,''))+'</li>');i++;}
      out.push('<ul>'+it.join('')+'</ul>');continue;
    }
    if(/^\s*\d+[.)]\s+/.test(L)){
      flush();var oi=[];
      while(i<lines.length&&/^\s*\d+[.)]\s+/.test(lines[i])){oi.push('<li dir="auto">'+mdInline(lines[i].replace(/^\s*\d+[.)]\s+/,''))+'</li>');i++;}
      out.push('<ol>'+oi.join('')+'</ol>');continue;
    }
    if(/^\s*>\s?/.test(L)){
      flush();var bq=[];
      while(i<lines.length&&/^\s*>\s?/.test(lines[i])){bq.push(lines[i].replace(/^\s*>\s?/,''));i++;}
      out.push('<blockquote dir="auto">'+mdInline(bq.join(' '))+'</blockquote>');continue;
    }
    if(/^\s*\|/.test(L)&&i+1<lines.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i+1])){
      flush();
      var head=lines[i].replace(/^\s*\|/,'').replace(/\|\s*$/,'').split('|');
      i+=2;var rows=[];
      while(i<lines.length&&/^\s*\|/.test(lines[i])){
        rows.push(lines[i].replace(/^\s*\|/,'').replace(/\|\s*$/,'').split('|').map(function(c){return c.trim();}));
        i++;
      }
      var html='<table><thead><tr>'+head.map(function(c){return '<th>'+mdInline(c.trim())+'</th>';}).join('')+'</tr></thead><tbody>';
      rows.forEach(function(r){html+='<tr>'+r.map(function(c){return '<td dir="auto">'+mdInline(c)+'</td>';}).join('')+'</tr>';});
      out.push(html+'</tbody></table>');continue;
    }
    para.push(L.trim());i++;
  }
  flush();return out.join('\n');
}
