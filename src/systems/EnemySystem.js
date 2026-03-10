import Enemy from "../entities/Enemy"
import {
    ENEMY_DESPAWN_Y,
    ENEMY_SPAWN_DELAY,
    ENEMY_SPAWN_AMOUNT,
    MAX_ENEMY_SPAWN_AMOUNT,
    ENEMY_SPEED,
    ENEMY_MIN_SPAWN_DISTANCE
} from "../constants/GameConfig";

export default class EnemySystem {
    constructor(scene) {
        this.scene = scene
        this.enemySpeedMultiplier = 1

        // VARIABLE
        this.spawnDelay = ENEMY_SPAWN_DELAY
        this.spawnAmount = ENEMY_SPAWN_AMOUNT
        this.maxSpawnAmount = MAX_ENEMY_SPAWN_AMOUNT

        this.allowedTypes = ["normal"]
        this.spawnPatterns = ["random"]

        // ENEMY (MUSUH) -> BUAT GEROMBOLAN MUSUH
        this.enemies = scene.physics.add.group();

        // MEMBUAT MUSUH SALING BERTABRAKAN
        scene.physics.add.collider(this.enemies, this.enemies)
    }

    start() {
        if (this.spawnTimer) {
            this.spawnTimer.remove()
        }

        // WAKTU MUSUH DIPANGGIL (TIMER SPAWN)
        this.spawnTimer = this.scene.time.addEvent({
            delay: this.spawnDelay, // MUSUH MUNCUL SETIAP 1 DETIK
            callback: this.spawnEnemy, // FUNGSI MUSUH DIPANGGIL
            callbackScope: this, // UNTUK MENGAKSES FUNGSI
            loop: true, // MUSUH MUNCUL BERULANG
        })
    }

    // FUNGSI SPAWN MUSUH 
    spawnEnemy() {
        const pattern = Phaser.Utils.Array.GetRandom(this.spawnPatterns)

        switch (pattern) {
            case "double_side":
                this.spawnDoubleSide()
                break

            case "rain":
                this.spawnRain()
                break

            case "center_burst":
                this.spawnCenterBurst()
                break

            default:
                this.spawnRandom()
        }
    }

    // SPAWN RANDOM PATTERN
    spawnRandom() {
        for (let i = 0; i < this.spawnAmount; i++) {
            // ==================================================
            // MENENTUKAN POSISI SPAWN YANG TIDAK BERDEMPETAN
            // ==================================================
            let spawnX
            let attempts = 0
            const maxAttempts = 10

            do {
                // RANDOM POSISI X DI LAYAR
                spawnX = Phaser.Math.Between(50, this.scene.scale.width - 50)
                attempts++
            } while (
                this.isTooClose(spawnX) && attempts < maxAttempts
            )

            this.spawnAt(spawnX, 0)
        }
    }

    // SPAWN DOUBLE SIDE PATTERN
    spawnDoubleSide() {

        const leftX = 50
        const rightX = this.scene.scale.width - 50

        // Y dasar spawn
        const baseY = Phaser.Math.Between(-150, -50)

        // OFFSET AGAR TIDAK SELALU SEJAJAR
        const offset = Phaser.Math.Between(-30, 30)

        this.spawnAt(leftX, baseY)
        this.spawnAt(rightX, baseY + offset)
    }

    // ======================================
    // SPAWN RAIN PATTERN
    // MUSUH JATUH SEPERTI HUJAN
    // ======================================

    spawnRain() {

        // LEBAR LAYAR GAME
        const width = this.scene.scale.width

        // JARAK DASAR ANTAR MUSUH
        const spacing = width / (this.spawnAmount + 1)

        for (let i = 1; i <= this.spawnAmount; i++) {

            // POSISI DASAR X
            let x = spacing * i

            // RANDOM OFFSET AGAR TIDAK TERLALU RAPI
            x += Phaser.Math.Between(-20, 20)

            // SPAWN DARI ATAS LAYAR DENGAN POSISI Y BERBEDA
            const y = Phaser.Math.Between(-120, -40)

            // MEMBUAT MUSUH
            this.spawnAt(x, y)

        }
    }

    // ======================================
    // SPAWN CENTER BURST PATTERN
    // MUSUH MENYEBAR DARI TENGAH
    // ======================================
    spawnCenterBurst() {

        // POSISI TENGAH LAYAR
        const centerX = this.scene.scale.width / 2

        for (let i = 0; i < this.spawnAmount; i++) {

            // OFFSET DASAR AGAR MENYEBAR
            const baseOffset = (i - (this.spawnAmount - 1) / 2) * 60

            // RANDOM OFFSET AGAR TIDAK TERLALU SIMETRIS
            const randomOffset = Phaser.Math.Between(-25, 25)

            // POSISI X AKHIR
            const x = centerX + baseOffset + randomOffset

            // POSISI Y SPAWN DI ATAS LAYAR
            const y = Phaser.Math.Between(-120, -40)

            // MEMBUAT MUSUH
            this.spawnAt(x, y)
        }
    }

    // MEKANISME SPAWN
    spawnAt(x, y) {
        // TIPE MUSUH
        const types = this.allowedTypes

        const type = types[
            Phaser.Math.Between(0, types.length - 1)
        ]

        // VARIASI KECEPATAN
        const speedVariation = Phaser.Math.FloatBetween(0.8, 1.3)

        // MUSUH
        Enemy.spawn(
            this.scene,
            this.enemies,
            ENEMY_SPEED * this.enemySpeedMultiplier * speedVariation,
            type,
            x,
            y
        )
    }

    // FUNGSI UNTUK MENGECEK APAKAH POSISI SPAWN TERLALU DEKAT DENGAN MUSUH LAIN
    isTooClose(spawnX) {
        let tooClose = false
        this.enemies.children.iterate((enemy) => {
            if (!enemy) return

            const distance = Math.abs(enemy.x - spawnX)
            if (distance < ENEMY_MIN_SPAWN_DISTANCE) {
                tooClose = true
            }
        })
        return tooClose
    }

    // MENGHENTIKAN SPAWN MUSUH DAN CHAOS
    stop() {
        this.spawnTimer.remove()
    }

    // MEKANIK UPDATE SKOR KETIKA BERHASIL MELEWATI MUSUH
    update(player, scoreSystem) {

        if (!player || !scoreSystem) return

        // CEK MUSUH KELUAR LAYAR -> SUPAYA BISA HAPUS MUSUH UNTUK MEMINIMALKAN LAG
        this.enemies.children.iterate((enemy) => {

            if (!enemy) return

            // ======================================
            // ZIGZAG ENEMY
            // ======================================
            if (enemy.zigzag) {
                if (!enemy.zigzagPhase) {
                    enemy.zigzagPhase = Phaser.Math.Between(0, 100)
                }

                // MENAMBAH PHASE UNTUK PERGERAKAN SIN
                enemy.zigzagPhase += 0.08

                // LEBAR GERAK ZIGZAG
                enemy.zigzagAmplitude = Phaser.Math.Between(2, 4)

                // GERAK KIRI KANAN
                enemy.x += Math.sin(enemy.zigzagPhase) * enemy.zigzagAmplitude

                // ROTASI AGAR TERLIHAT HIDUP
                enemy.rotation += 0.04
            }


            // ======================================
            // HUNTER ENEMY
            // ======================================
            if (enemy.hunter) {
                // KECEPATAN MENGEJAR PLAYER
                const chaseSpeed = 2

                // HITUNG SELISIH POSISI PLAYER DAN ENEMY
                const dx = player.x - enemy.x

                // GERAK SMOOTH MENUJU PLAYER
                enemy.x += dx * 0.02 * chaseSpeed
            }


            // ======================================
            // DESPAWN ENEMY
            // ======================================

            if (enemy.y > ENEMY_DESPAWN_Y) {

                // HAPUS MUSUH DARI GAME
                enemy.destroy()

                // TAMBAH SCORE KARENA BERHASIL MENGHINDAR
                scoreSystem.add(10)
            }
        })
    }
}