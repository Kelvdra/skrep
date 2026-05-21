/*
Code By: Hydra
Channel: https://whatsapp.com/channel/0029VadrgqYKbYMHyMERXt0e
Note: Jangan Hapus WM ini!
Apikey nya ambil di https://apii.kelvdra.my.id
*/

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let [url, q] = text.split(' ');
  if (!url) return m.reply(`Format: ${usedPrefix + command} <url> [resolusi]`);

  try {
    m.react("⏱")
if (/yta|ytmp3|ytaudio/i.test(command)) {
   let data = await (await fetch(`https://apii.kelvdra.my.id/api/download/ytmp3?url=${url}&resolusi=${q || "128"}&apikey=`)).json()
  conn.sendWithThumbnail(m.chat, { 
  text: data.metadata.description, 
  title: `乂 YTMP3 - ${data.download.quality || '128kbps'}`, 
  body: data.metadata.title || 'YouTube Audio', 
  thumbnailUrl: data.metadata.thumbnail,
  sourceUrl: url
}, m)
   conn.sendMessage(m.chat, {
    audio: { url: data.download.url },
    mimetype: 'audio/mpeg',
    fileName: `${data.metadata.title || 'yt_audio'}.mp3`
  }, { quoted: m });
    } else {
       let data = await (await fetch(`https://apii.kelvdra.my.id/api/download/ytmp4?url=${url}&resolusi=${q || "480"}&apikey=`)).json()
      let cap = `*${data.metadata.title || "-"}*\n\n⌬ Ext: Download\n⌬ ID: ${data.metadata.videoId || "-"}\n⌬ Durasi: ${data.metadata.timestamp || "-"}\n⌬ Upload: ${data.metadata.ago || "-"}\n⌬ Views: ${data.metadata.views || "-"}\n⌬ Quality: ${data.download.quality || "-"}\n⌬ Channel: ${data.metadata.author.name || "-"}`;
      await conn.sendFile(m.chat, data.download.url, `${data.metadata.title || "videonya"}.mp4`, cap, m);
    }
    m.react("")
  } catch (e) {
    m.reply('❌ Gagal:\n' + e);
  }
};

handler.help = ['yta', 'ytv'];
handler.description = "url bitrate/resolusi";
handler.tags = ['downloader'];
handler.command = /^(ytaudio|ytmp3|yta|ytvideo|ytmp4|ytv)$/i;
handler.limit = 3;
handler.register = true;

export default handler
