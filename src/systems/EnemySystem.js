import Enemy from "../entities/Enemy"
import {
    ENEMY_DESPAWN_Y,
    ENEMY_SPAWN_DELAY,
    ENEMY_SPAWN_AMOUNT,
    MAX_ENEMY_SPAWN_AMOUNT,
    ENEMY_SPEED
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

        // ENEMY (MUSUH) -> BUAT GEROMBOLAN MUSUH
        this.enemies = scene.physics.add.group();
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
        for (let i = 0; i < this.spawnAmount; i++) {
            // TIPE MUSUH
            const types = this.allowedTypes

            const type = types[
                Phaser.Math.Between(0, types.length - 1)
            ]

            Enemy.spawn(
                this.scene,
                this.enemies,
                ENEMY_SPEED * this.enemySpeedMultiplier,
                type
            )
        }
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

            // ZIGZAG ENEMY
            if (enemy.zigzag) {
                enemy.x += Math.sin(enemy.y * 0.05) * 3
                enemy.rotation += 0.05
            }

            // HUNTER ENEMY
            if (enemy.hunter) {
                if (player.x > enemy.x) {
                    enemy.x += 1.5
                } else {
                    enemy.x -= 1.5
                }
            }

            if (enemy.y > ENEMY_DESPAWN_Y) {
                enemy.destroy()

                scoreSystem.add(10)
            }
        })
    }
}