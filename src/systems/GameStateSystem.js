import GameOverUI from "../ui/GameOverUI"

export default class GameStateSystem {
    constructor(scene) {
        this.scene = scene
        // STATE GAME OVER (DEFAULT FALSE)
        this.isGameOver = false
    }

    // FUNGSI GAME OVER
    gameOver() {
        if (this.isGameOver) return

        this.isGameOver = true
        const scene = this.scene
        scene.cameras.main.shake(300, 0.02)
        scene.physics.pause()
        scene.enemySystem.stop()
        scene.waveSystem.stop()
        GameOverUI.show(scene, scene.scoreSystem.score)
    }

}