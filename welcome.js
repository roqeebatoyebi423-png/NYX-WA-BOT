const fs = require('fs')
const axios = require('axios')
const { jidNormalizedUser } = require('@whiskeysockets/baileys')

const loadJsonSafe = (path, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(path))
  } catch (e) {
    return fallback
  }
}

let set_welcome_db = loadJsonSafe('./database/set_welcome.json', [])
let set_left_db = loadJsonSafe('./database/set_left.json', [])

fs.watchFile('./database/set_welcome.json', () => {
  set_welcome_db = loadJsonSafe('./database/set_welcome.json', [])
})

fs.watchFile('./database/set_left.json', () => {
  set_left_db = loadJsonSafe('./database/set_left.json', [])
})

const { isSetWelcome, getTextSetWelcome } = require('./setwelcome')
const { isSetLeft, getTextSetLeft } = require('./setleft')

module.exports.welcome = async (iswel, isleft, satanic, anu) => {
  try {
    if (!iswel && !isleft) return
    
    const metadata = await satanic.groupMetadata(anu.id)
    const groupName = metadata.subject || 'Grup'
    const memberCount = metadata.participants?.length || 0
    const groupDesc = metadata.desc || '-'
    const fallbackImage = 'https://i.ibb.co/1s8T3sY/48f7ce63c7aa.jpg'
    
    for (let num of anu.participants) {
      if (!num) continue
      
      const pushName = num.split('@')[0]
      let pp_user
      try {
        pp_user = await satanic.profilePictureUrl(num, 'image')
      } catch {
        pp_user = fallbackImage
      }
      
      // WELCOME
      if (anu.action === 'add' && iswel === true) {
        try {
          if (isSetWelcome(anu.id, set_welcome_db)) {
            let teks = await getTextSetWelcome(anu.id, set_welcome_db)
            teks = teks
              .replace(/@user/gi, `@${pushName}`)
              .replace(/@group/gi, groupName)
              .replace(/@desc/gi, groupDesc)
            
            await satanic.sendMessage(anu.id, {
              text: teks,
              mentions: [num]
            })
          } else {
            const welcomeUrl = `https://api.siputzx.my.id/api/canvas/welcomev5?username=${encodeURIComponent(pushName)}&guildName=${encodeURIComponent(groupName)}&memberCount=${memberCount}&avatar=${encodeURIComponent(pp_user)}&background=https://raw.githubusercontent.com/yuusuke1101/Yuugames/refs/heads/main/Alisa%20Mikahilovna%20Kujou%20(Alya).jpg&quality=50`
            
            const imgRes = await axios.get(welcomeUrl, { responseType: 'arraybuffer', timeout: 15000 })
            
            await satanic.sendMessage(anu.id, {
              image: Buffer.from(imgRes.data),
              caption: `╭─❖ 「 *WELCOME* 」 ❖
│ 👋 Halo @${pushName}
│
│ Selamat datang di
│ *${groupName}*
│
│ 📊 Member ke : ${memberCount}
╰───────────────`,
              mentions: [num]
            })
          }
        } catch (err) {
          await satanic.sendMessage(anu.id, {
            text: `👋 Selamat datang @${pushName} di *${groupName}*`,
            mentions: [num]
          })
        }
      }
      
      // GOODBYE
      else if (anu.action === 'remove' && isleft === true) {
        try {
          if (isSetLeft(anu.id, set_left_db)) {
            let teks = await getTextSetLeft(anu.id, set_left_db)
            teks = teks
              .replace(/@user/gi, `@${pushName}`)
              .replace(/@group/gi, groupName)
              .replace(/@desc/gi, groupDesc)
            
            await satanic.sendMessage(anu.id, {
              text: teks,
              mentions: [num]
            })
          } else {
            const goodbyeUrl = `https://api.siputzx.my.id/api/canvas/goodbyev2?username=${encodeURIComponent(pushName)}&guildName=${encodeURIComponent(groupName)}&memberCount=${memberCount}&avatar=${encodeURIComponent(pp_user)}&background=https://raw.githubusercontent.com/yuusuke1101/Yuugames/refs/heads/main/Alisa%20Mikahilovna%20Kujou%20(Alya).jpg`
            
            const imgRes = await axios.get(goodbyeUrl, { responseType: 'arraybuffer', timeout: 15000 })
            
            await satanic.sendMessage(anu.id, {
              image: Buffer.from(imgRes.data),
              caption: `╭─❖ 「 *GOODBYE* 」 ❖
│ 👋 Sampai jumpa @${pushName}
│
│ Terima kasih sudah berada di
│ *${groupName}*
╰───────────────`,
              mentions: [num]
            })
          }
        } catch (err) {
          await satanic.sendMessage(anu.id, {
            text: `👋 Sampai jumpa @${pushName}`,
            mentions: [num]
          })
        }
      }
    }
  } catch (err) {
    console.error('Error welcome.js:', err.message)
  }
}