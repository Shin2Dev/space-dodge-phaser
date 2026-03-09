export default class GameOverUI {
    // SHOW UI
    static show(scene, score) {
        const width = scene.scale.width
        const height = scene.scale.height

        // BACKGROUND GELAP + FADE IN
        const bg = scene.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000
        ).setAlpha(0)

        // TWEENS BACKGROUND GELAP (ANIMASI)
        scene.tweens.add({
            targets: bg,
            alpha: 0.5,
            duration: 100,
        })

        // TEXT GAME OVER
        const gameOverText = scene.add.text(width / 2, height / 2 - 50, "GAME OVER", {
            fontSize: "48px",
            color: "#ffffff"
        }).setOrigin(0.5)

        // ANIMASI TEXT GAME OVER
        scene.tweens.add({
            targets: gameOverText,
            scale: 1.2,
            duration: 500,
            yoyo: true,
            repeat: -1
        })

        // SCORE TEXT
        scene.add.text(width / 2, height / 2, "Score: " + score, {
            fontSize: "32px",
            color: "#ffffff"
        }).setOrigin(0.5)

        // RESTART TEXT
        const restart = scene.add.text(
            width / 2,
            height / 2 + 80,
            "Restart Game",
            {
                fontSize: "28px",
                color: "#ffff00"
            }
        ).setOrigin(0.5)

        // MEMBUAT TOMBOL RESTART & CURSOR POINTER
        restart.setInteractive({ useHandCursor: true })

        // HOVER UBAH TEKS & SCALE
        restart.on("pointerover", () => {
            restart.setStyle({ color: "#ffffff" })

            scene.tweens.add({
                targets: restart,
                scale: 1.1,
                duration: 150
            })
        })

        restart.on("pointerout", () => {
            restart.setStyle({ color: "#ffff00" })

            scene.tweens.add({
                targets: restart,
                scale: 1,
                duration: 150
            })
        })

        // KLIK RESTART (OPSI 1)
        restart.on("pointerdown", () => {
            scene.scene.restart()
        })

        // KLIK RESTART PAKAI SPACE (OPSI 2)
        scene.input.keyboard.once("keydown-SPACE", () => {
            scene.scene.restart()
        })
    }
}