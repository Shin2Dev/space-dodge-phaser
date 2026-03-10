export default class ScoreSystem {
    constructor(scene) {
        this.scene = scene
        this.score = 0

        // MENYIMPAN HIGH SCORE
        const savedHighScore = localStorage.getItem("highscore")

        this.highScore = savedHighScore ? parseInt(savedHighScore) : 0

        // HIGH SCORE
        this.scoreText = scene.add.text(
            10,
            10,
            `Score: ${this.score} | High Score: ${this.highScore}`,
            {
                fontFamily: '"Orbitron"',
                fontSize: "16px",
                color: "#ffffff"
            }
        ).setDepth(10)
    }

    // MEKANIK PENAMBAHAN SKOR
    add(points) {

        this.score += points

        if (this.score > this.highScore) {
            this.highScore = this.score
            localStorage.setItem("highscore", this.highScore)
        }

        this.scoreText.setText(
            "Score: " + this.score +
            " | High Score: " + this.highScore
        )

        // reset scale supaya tidak terus membesar
        this.scene.tweens.killTweensOf(this.scoreText)
        this.scoreText.setScale(1)

        // animasi zoom
        this.scene.tweens.add({
            targets: this.scoreText,
            scale: 1.3,
            duration: 120,
            yoyo: true,
            ease: "Back.Out"
        })

    }
}
