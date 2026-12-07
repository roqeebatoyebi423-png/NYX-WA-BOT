require("./satanic")
const fs = require('fs')
const path = require('path')

global.owner = process.env.OWNER_NUMBER || ""
global.nobot = process.env.BOT_NUMBER || ""
global.namaowner = process.env.OWNER_NAME || "NYX Owner"
global.ownername = global.namaowner
global.namaBot = "NYX-MultiDevice"
global.title = "NYX-MultiDevice"
global.wlcm = false
global.welcomeBg = 'https://i.ibb.co/4YBNyvP/mountain-sunset.jpg';
global.goodbyeBg = 'https://i.ibb.co/4YBNyvP/images-76.jpg';
global.domain = "https://free-restapi.biz.id/"
global.thumbnail = "https://c.termai.cc/i116/Km54h1.jpg" // Fallback thumbnail
const nyxPicturePath = path.join(__dirname, 'nyx-media', 'nyx.jpg')
global.thumbnailBuffer = fs.existsSync(nyxPicturePath) ? fs.readFileSync(nyxPicturePath) : null
try {
  const menuThumbPath = path.join(__dirname, 'lib', 'thumb')
  if (global.thumbnailBuffer) fs.copyFileSync(nyxPicturePath, menuThumbPath)
  else if (!fs.existsSync(menuThumbPath) && fs.existsSync(path.join(__dirname, 'lib', 'thumb.jpg'))) fs.copyFileSync(path.join(__dirname, 'lib', 'thumb.jpg'), menuThumbPath)
} catch (e) { console.error('Could not prepare NYX menu picture:', e.message) }
// Jangan Di ubah

global.welcomeImage = 'https://c.termai.cc/i191/zZjmX.png'
global.welcomeVideo = 'https://c.termai.cc/i191/zZjmX.png'
global.leftImage = 'https://c.termai.cc/i191/zZjmX.png'
global.leftVideo = 'https://c.termai.cc/i191/zZjmX.png'
global.thumbnailadzan = 'https://c.termai.cc/i108/XIc.png'

global.autogroup = global.autogroup || {};
global.lastAutoGroup = global.lastAutoGroup || {};
global.isExecuting = false;

global.creator = `${owner}@s.whatsapp.net` 
global.foother = `© ${namaBot}`
global.versi = "New"
global.pairing = "SATAGANZ" //PAIRING BISA DI UBAH////
//////NOTE TIDAK BERUBAH KODE PAIRING YANG ADA EROR///////////
global.idch = "120363422340494910@newsletter"
global.linkSaluran = "https://whatsapp.com/channel/0029VbBOXZ6AojZ23z5ieI3z"
global.onlygrup = false
global.autoshalat = false
global.onlygroup = false
global.onlypc = false
global.audio = "https://c.termai.cc/a177/h6b.opus"
global.sakey = process.env.REST_API_KEY || "" // Set your own REST API key in the hosting environment 
//// https://free-restapi.biz.id// ///
///ambil apikey di website itu//////
/////

///// BUAT NOTA STRUK CANVAS
global.namastore = 'NYX STORE'
global.sloganstore = 'Melayani Dengan Hati'
global.alamatstore = 'JL. RAYA JAKARTA NO. 123, JAKARTA'
global.nohpstore = ''
global.emailstore = ''
global.npwpstore = '01.234.567.8-901.000'
global.websitestore = 'www.satanicstore.com'
global.footerstore = 'MELAYANI DENGAN HATI'


//// BUAT SURAT SAKIT CANVAS ///
global.namars = 'PUSKESMAS KECAMATAN MELATI'
global.alamatrs = 'Jl. Melati No. 100, Jakarta Timur'
global.telprs = '(021) 8765432'
global.emailrs = 'puskesmas.melati@jakarta.go.id'
global.websiters = 'www.puskesmasmelati.go.id'
global.npwprs = '01.234.567.8-901.000'
global.kotars = 'Jakarta'
global.provinsirs = 'DKI Jakarta'
global.kodeposrs = '13450'

global.namadokter = 'dr. Siti Rahayu, Sp.PD'
global.nipdokter = '19820315 201001 2 005'
global.sipdokter = 'SIP.446/5678/DU/2024'
global.spesialisdokter = 'Dokter Spesialis Penyakit Dalam'
global.ttddokter = 'https://example.com/ttd-dokter.png'


global.allowedGroupIds = global.allowedGroupIds || [""];

/* ========== GLOBAL PAYMENT (SEMUA PAKAI URL) ========== */

// IMAGE URL - E-WALLET
global.danaImage = 'https://c.termai.cc/i108/58xw.jpg';
global.gopayImage = 'https://c.termai.cc/i108/58xw.jpg';
global.shopeePayImage = 'https://c.termai.cc/i108/58xw.jpg';
global.qris = 'https://c.termai.cc/i108/58xw.jpg';
global.qrisImage = 'https://c.termai.cc/i102/M56AQ.jpg'

// IMAGE URL - BANK
global.bcaImage = 'https://c.termai.cc/i108/58xw.jpg';
global.briImage = 'https://c.termai.cc/i108/58xw.jpg';
global.mandiriImage = 'https://c.termai.cc/i108/58xw.jpg';

// E-WALLET - DANA
global.nodana = "";
global.andana = "";

// E-WALLET - GOPAY
global.nogopay = "";
global.angopay = "";

// E-WALLET - SHOPEEPAY
global.noshopeepay = "";
global.anshoppepay = "";

// BANK BCA
global.nobca = "";
global.anbca = "";

// BANK BRI
global.nobri = "";
global.anbri = "";

// BANK MANDIRI
global.nomandiri = "";
global.anmandiri = "";


/* ========== END GLOBAL PAYMENT ========== */

global.domainpanel = process.env.PANEL_DOMAIN || "" // Domain panel (tanpa slash di akhir)
global.apikey = process.env.PANEL_API_KEY || "" // API Key Application (harus Read & Write)
global.capikey = process.env.PANEL_CLIENT_API_KEY || "" // Client API Key
global.nests = '5'
global.eggsnya = '15'
global.nodes = '1'
global.location3 = '1'
global.memory = '7050' // Memory 7GB
global.disk = '7050' // Disk 7GB
global.cpu = '210' // CPU 210%


global.banned = []
global.nama = namaBot 
global.namach = nama 
global.namafile = foother 
global.author = namaowner
global.welcome = false
global.leave = false
global.antitags = false
global.welcomeMsg = "awkawkwwk"
global.leaveMsg = "awkww yatim oit"
global.autoreadsw = false
global.autoreactsw = false
global.autoreactemoji = 'ðŸ˜‚'
global.tekspushkon = ""
global.tekspushkonv2 = ""
global.tekspushkonv3 = ""
global.tekspushkonv4 = ""

module.exports = {
  nobot: global.nobot,
  owner: global.owner,
  botName: global.botName
}


// Settings reply ~~~~~~~~~//
global.mess = {
    wait: "wait be processed",
    owner: "Khusus Owner",
    prem: "Khusus Premium",
    group: "Khusus di Group Chat",
    admin: "Khusus Admin",
    botadmin: "Bot Harus Jadi Admin",
    private: "Khusus di Private Chat",
    done: "Sukses"
}

global.packname = nama
global.author = namaBot

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})