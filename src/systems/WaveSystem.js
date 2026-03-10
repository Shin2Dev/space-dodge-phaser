import { GAMEPLAY_DELAY } from "../constants/GameConfig"

export default class WaveSystem {
    constructor(scene, enemySystem) {
        this.scene = scene
        this.enemySystem = enemySystem

        this.wave = 1
        this.waveDuration = GAMEPLAY_DELAY

        // TEXT WAVE
        this.waveText = scene.add.text(
            scene.scale.width - 10,
            10,
            "Wave 1",
            {
                fontFamily: '"Orbitron"',
                fontSize: "16px",
                color: "#ffffff"
            }
        ).setOrigin(1, 0)

        this.startWave()
    }

    startWave() {

        this.waveText.setText("Wave " + this.wave)

        // ANIMASI WAVE
        this.scene.tweens.add({
            targets: this.waveText,
            scale: 1.3,
            duration: 200,
            yoyo: true
        })

        const text = this.scene.add.text(
            400,
            300,
            "WAVE " + this.wave,
            { fontSize: "36px", color: "#ffffff", fontFamily: '"Press Start 2P"' }
        ).setOrigin(0.5).setDepth(10)

        this.scene.tweens.add({
            targets: text,
            alpha: 0,
            duration: 2000,
            onComplete: () => text.destroy()
        })

        // KONFIGURASI WAVE
        this.configureWave()

        // MULAI SPAWN MUSUH
        this.enemySystem.start()

        // WAVE BERLANGSUNG
        this.waveTimer = this.scene.time.delayedCall(
            this.waveDuration,
            () => this.endWave()
        )
    }

    stop() {
        // MENGHENTIKAN WAVE DAN SPAWN MUSUH KETIKA GAME OVER
        if (this.waveTimer) {
            this.waveTimer.remove()
        }
        if (this.enemySystem) {
            this.enemySystem.stop()
        }
    }

    endWave() {
        // STOP SPAWN MUSUH
        this.enemySystem.stop()

        // NAIK WAVE
        this.wave++

        // JEDA ANTAR WAVE
        this.scene.time.delayedCall(
            3000,
            () => this.startWave()
        )
    }

    configureWave() {
        const enemySystem = this.enemySystem

        // RESET BASE
        enemySystem.spawnAmount = 1
        enemySystem.enemySpeedMultiplier = 1
        enemySystem.allowedTypes = ["normal"]
        enemySystem.spawnPatterns = ["random"]

        // KONFIGURASI FITUR BERDASARKAN WAVE
        const waveConfig = {
            2: { patterns: ["double_side"] },
            3: { types: ["zigzag"] },
            4: { patterns: ["rain"] },
            6: { types: ["hunter"] },
            7: { patterns: ["center_burst"] }
        }

        // AKTIFKAN FITUR SESUAI WAVE
        Object.keys(waveConfig).forEach((waveKey) => {
            if (this.wave >= waveKey) {
                const config = waveConfig[waveKey]
                if (config.types) {
                    enemySystem.allowedTypes.push(...config.types)
                }
                if (config.patterns) {
                    enemySystem.spawnPatterns.push(...config.patterns)
                }
            }
        })

        // SCALE SPAWN MUSUH
        enemySystem.spawnAmount = Math.min(
            1 + Math.floor(this.wave * 0.6),
            5
        )

        // SCALE KECEPATAN MUSUH
        enemySystem.enemySpeedMultiplier =
            1 + (this.wave * 0.15)
    }
}