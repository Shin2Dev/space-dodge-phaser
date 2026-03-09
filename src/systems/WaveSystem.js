import { GAMEPLAY_DELAY } from "../constants/GameConfig"

export default class WaveSystem {
    constructor(scene, enemySystem) {
        this.scene = scene
        this.enemySystem = enemySystem

        this.wave = 1
        this.waveDuration = GAMEPLAY_DELAY

        this.startWave()
    }

    startWave() {

        console.log("Wave", this.wave)

        const text = this.scene.add.text(
            400,
            300,
            "WAVE " + this.wave,
            { fontSize: "48px", color: "#ffffff" }
        ).setOrigin(0.5)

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

        // WAVE 3 -> ZIGZAG
        if (this.wave >= 3) {
            enemySystem.allowedTypes.push("zigzag")
        }

        // WAVE 6 -> HUNTER
        if (this.wave >= 6) {
            enemySystem.allowedTypes.push("hunter")
        }

        // SPAWN SCALE
        enemySystem.spawnAmount = Math.min(
            1 + Math.floor(this.wave / 2),
            5
        )

        // SPEED SCALE
        enemySystem.enemySpeedMultiplier =
            1 + (this.wave * 0.15)
    }
}