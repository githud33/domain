// แท็ก class="s1"  ( https://รักซีรี่ย์จีน.com )
// https://meeplayer.com/hls/+++/master
// https://meeplayer.com/hlsr2/+++/master
// แท็ก class="s1"  ( https://series-168.com )
// https://cdn.meeplayer.com/files/+++/playerlist.m3u8
(function() {
    var myDomain = "https://meeplayer.com/hlsr2/";
   // var myDomain = "https://cdn.meeplayer.com/files/";
    var playlistFile = "master";
  //  var playlistFile = "playerlist.m3u8";
    var sources = document.querySelectorAll('source.s1');

    sources.forEach(function(sourceTag) {
        var currentFile = sourceTag.getAttribute('src');
        if (currentFile && !currentFile.startsWith('http')) {
            // ลบ / นำหน้าถ้ามี
            var cleanPath = currentFile.replace(/^\/+/, '');

            // แยก query string (ถ้ามี)
            var parts = cleanPath.split('?');
            var folderPath = parts[0];
            var queryString = parts.length > 1 ? '?' + parts.slice(1).join('?') : '';

            // จัดการให้มี / คั่นระหว่างโฟลเดอร์กับ master.m3u8 , playerlist.m3u8 พอดี 1 ตัว
            if (!folderPath.toLowerCase().endsWith('/' + playlistFile)) {
                folderPath = folderPath.replace(/\/+$/, '') + '/' + playlistFile;
            }

            sourceTag.setAttribute('src', myDomain + folderPath + queryString);
        }
    });
})();
//===============================
/**/
var video = document.getElementById("main-video");

// วิ่งไปหาแท็กที่มี id="m3" หรือ id="mk" หรือ id="tx" ทั้งหมดมาลูปเพื่อลบออก
document.querySelectorAll(".s2, .mp, #mp, #m300, #mk, #ru, #tx").forEach(function(mediaSource) {
    mediaSource.remove();
});

// สั่งโหลดวิดีโอใหม่และเล่นทันที (ยุบรวมเหลือชุดเดียวพอครับ)
if (video) {
    video.load();
  //  video.play(); // สั่งให้เล่นวิดีโอตัวที่เหลืออยู่ (id="mp") ทันที ***ถ้าเปิดแท็กตัวนี้ เริ่มเล่นทันทีโดยที่คนดูไม่ต้องกดปุ่ม Play สามารถเพิ่มคำสั่ง .play()
}
/****/
