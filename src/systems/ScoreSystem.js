export default class ScoreSystem {
    constructor(scene) {
        this.scene = scene
        this.score = 0

        this.scoreText = scene.add.text(10, 10, "Score: 0", {
            fontSize: "18px",
            fill: "#ffffff"
        })
    }

    // MEKANIK PENAMBAHAN SKOR
    add(points) {

        this.score += points

        this.scoreText.setText("Score: " + this.score)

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
