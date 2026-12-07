const fs = require('fs');
const path = require('path');

// Konfigurasi
const GROUP_FILE = './database/groups.json'; // Sesuaikan path

function loadGroupList() {    
    try {
        const fileExists = fs.existsSync(GROUP_FILE);
        
        if (!fileExists) {
            const dbDir = path.dirname(GROUP_FILE);            
            
            if (!fs.existsSync(dbDir)) {                
                fs.mkdirSync(dbDir, { recursive: true });
            }
            
            const defaultData = JSON.stringify({ groups: [] }, null, 2);
            fs.writeFileSync(GROUP_FILE, defaultData);          
            return [];
        }
        const data = fs.readFileSync(GROUP_FILE, 'utf8');      
        const parsed = JSON.parse(data);
           
        if (parsed && parsed.groups && Array.isArray(parsed.groups)) {          
            return parsed.groups;
        }
        
        fs.writeFileSync(GROUP_FILE, JSON.stringify({ groups: [] }, null, 2));
        
        return [];
        
    } catch (e) {     
        try {
            fs.writeFileSync(GROUP_FILE, JSON.stringify({ groups: [] }, null, 2));
        } catch (err) {           
        }
        return [];
    }
}

function saveGroupList(list) {    
    try {
        console.log(`📊 [saveGroupList] List yang akan disimpan:`, list);
        
        if (!Array.isArray(list)) {            
            list = [];
        }
        
        const dbDir = path.dirname(GROUP_FILE);
        console.log(`📁 [saveGroupList] Directory: ${dbDir}`);
        
        if (!fs.existsSync(dbDir)) {
            console.log(`📁 [saveGroupList] Membuat directory: ${dbDir}`);
            fs.mkdirSync(dbDir, { recursive: true });
        }
        
        const dataToSave = JSON.stringify({ groups: list }, null, 2);
        fs.writeFileSync(GROUP_FILE, dataToSave);
        console.log(`💾 [saveGroupList] Data tersimpan:`, dataToSave);
        console.log(`✅ [saveGroupList] Berhasil menyimpan ${list.length} grup`);
        return true;
        
    } catch (e) {
        console.log(`❌ [saveGroupList] ERROR:`, e.message);
        console.log(`❌ [saveGroupList] Stack:`, e.stack);
        return false;
    }
}

// Ekspor fungsi
module.exports = {
    loadGroupList,
    saveGroupList
};