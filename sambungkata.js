// lib/sambungkata.js
const fs = require('fs');
const kataList = JSON.parse(fs.readFileSync("./database/kata-kata.json"))

class SambungKata {
    constructor(kataAwal, player1) {
        this.kataAwal = kataAwal.toLowerCase()
        this.kataTerakhir = kataAwal.toLowerCase()
        this.usedWords = [kataAwal.toLowerCase()]
        this.player1 = player1
        this.player2 = null
        this.lastPlayer = player1  // pemain terakhir yang menjawab
    }
    
    setPlayer2(player2) {
        this.player2 = player2
    }
    
    getCurrentPlayer() {
        // return pemain yang sedang bergilir (bukan yang terakhir menjawab)
        if (!this.player2) return this.player1
        return this.lastPlayer === this.player1 ? this.player2 : this.player1
    }
    
    getHurufAkhir() {
        return this.kataTerakhir.slice(-1)
    }
    
    getKataTerakhir() {
        return this.kataTerakhir
    }
    
    getJumlahKata() {
        return this.usedWords.length
    }
    
    getUsedWords() {
        return [...this.usedWords]
    }
    
    cekKataValid(kata) {
        // Cek huruf awal
        if (kata[0] !== this.getHurufAkhir()) {
            return { valid: false, pesan: `Kata harus berawalan huruf *${this.getHurufAkhir().toUpperCase()}*!` }
        }
        
        // Cek apakah kata ada di database
        let kataValid = kataList.some(k => k.toLowerCase() === kata.toLowerCase())
        if (!kataValid) {
            return { valid: false, pesan: `Kata "*${kata}*" tidak ditemukan dalam KBBI!` }
        }
        
        // Cek apakah kata sudah pernah dipakai
        if (this.usedWords.some(w => w.toLowerCase() === kata.toLowerCase())) {
            return { valid: false, pesan: `Kata "*${kata}*" sudah pernah digunakan!` }
        }
        
        return { valid: true }
    }
    
    cekBisaLanjut() {
        let hurufAkhir = this.getHurufAkhir()
        return kataList.some(kata => 
            kata[0] === hurufAkhir && 
            !this.usedWords.some(w => w.toLowerCase() === kata.toLowerCase())
        )
    }
    
    // Method untuk cek giliran
    isPlayerTurn(pemain) {
        if (!this.player2) return pemain === this.player1
        // Giliran adalah pemain yang BUKAN lastPlayer
        return pemain !== this.lastPlayer && (pemain === this.player1 || pemain === this.player2)
    }
    
    jawab(kata, pemain) {
        // Validasi: cek apakah ini giliran pemain
        if (!this.isPlayerTurn(pemain)) {
            let currentPlayer = this.getCurrentPlayer()
            return { valid: false, pesan: `Bukan giliranmu! Tunggu @${currentPlayer?.split('@')[0] || 'lawan'}` }
        }
        
        // Validasi: pastikan pemain adalah player1 atau player2
        if (pemain !== this.player1 && pemain !== this.player2) {
            return { valid: false, pesan: `Kamu tidak dalam permainan ini!` }
        }
        
        let cek = this.cekKataValid(kata)
        if (!cek.valid) return cek
        
        // Tambah kata
        this.usedWords.push(kata.toLowerCase())
        this.kataTerakhir = kata.toLowerCase()
        this.lastPlayer = pemain
        
        // Cek apakah game over (tidak bisa lanjut)
        if (!this.cekBisaLanjut()) {
            return { 
                valid: true, 
                gameOver: true, 
                winner: pemain,
                kataTerakhir: this.kataTerakhir,
                hurufAkhir: this.getHurufAkhir()
            }
        }
        
        return { 
            valid: true, 
            gameOver: false,
            kataTerakhir: this.kataTerakhir,
            hurufAkhir: this.getHurufAkhir(),
            nextPlayer: this.getCurrentPlayer()
        }
    }
}

module.exports = SambungKata