export default class GameOverUI {

    static show(scene, score) {

        const width = scene.scale.width
        const height = scene.scale.height

        // ===============================
        // BACKGROUND OVERLAY (FADE GELAP)
        // ===============================
        const overlay = scene.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000
        ).setAlpha(0)

        scene.tweens.add({
            targets: overlay,
            alpha: 0.65,
            duration: 250
        })


        // ===============================
        // PANEL UI
        // ===============================
        const panel = scene.add.rectangle(
            width / 2,
            height / 2,
            420,
            340,
            0x0a0f2a
        )
            .setStrokeStyle(2, 0x00ffff)
            .setAlpha(0)

        scene.tweens.add({
            targets: panel,
            alpha: 0.95,
            scale: { from: 0.8, to: 1 },
            duration: 350,
            ease: "Back.Out"
        })


        // ===============================
        // UI CONTAINER
        // Semua elemen UI masuk sini
        // supaya layout rapi
        // ===============================
        const ui = scene.add.container(width / 2, height / 2)


        // ===============================
        // HIGH SCORE STORAGE
        // ===============================
        let highScore = localStorage.getItem("highscore") || 0

        if (score > highScore) {
            localStorage.setItem("highscore", score)
            highScore = score
        }


        // ===============================
        // GAME OVER TITLE
        // ===============================
        const title = scene.add.text(
            0,
            -120,
            "GAME OVER",
            {
                fontFamily: '"Press Start 2P"',
                fontSize: "28px",
                color: "#ff4d6d"
            }
        ).setOrigin(0.5)

        title.setShadow(0, 0, "#ff4d6d", 18, true, true)

        scene.tweens.add({
            targets: title,
            scale: { from: 0.95, to: 1.1 },
            duration: 900,
            yoyo: true,
            repeat: -1
        })


        // ===============================
        // SCORE TEXT
        // ===============================
        const scoreText = scene.add.text(
            0,
            -30,
            "Score: " + score,
            {
                fontFamily: '"Orbitron"',
                fontSize: "20px",
                color: "#ffffff"
            }
        ).setOrigin(0.5)


        // ===============================
        // HIGH SCORE TEXT
        // ===============================
        const highScoreText = scene.add.text(
            0,
            10,
            "High Score: " + highScore,
            {
                fontFamily: '"Orbitron"',
                fontSize: "20px",
                color: "#00ffff"
            }
        ).setOrigin(0.5)


        // ===============================
        // NEW HIGH SCORE TEXT
        // ===============================
        if (score >= highScore) {

            const newText = scene.add.text(
                0,
                45,
                "NEW HIGH SCORE!",
                {
                    fontFamily: '"Orbitron"',
                    fontSize: "18px",
                    color: "#00ff88"
                }
            ).setOrigin(0.5)

            scene.tweens.add({
                targets: newText,
                alpha: { from: 0.3, to: 1 },
                duration: 400,
                yoyo: true,
                repeat: -1
            })

            ui.add(newText)
        }


        // ===============================
        // RESTART BUTTON
        // ===============================
        const restartBtn = this.createButton(
            scene,
            0,
            100,
            "RESTART",
            () => {
                scene.scene.restart()
            }
        )


        // ===============================
        // MAIN MENU BUTTON
        // ===============================
        const menuBtn = this.createButton(
            scene,
            0,
            140,
            "MAIN MENU",
            () => {
                scene.scene.start("MenuScene")
            }
        )


        // ===============================
        // MASUKKAN SEMUA UI KE CONTAINER
        // ===============================
        ui.add([
            title,
            scoreText,
            highScoreText,
            restartBtn,
            menuBtn
        ])


        // ===============================
        // SPACE KEY RESTART
        // ===============================
        scene.input.keyboard.once("keydown-SPACE", () => {
            scene.scene.restart()
        })

    }


    // =========================================
    // HELPER FUNCTION BUTTON
    // supaya tidak duplikasi kode
    // =========================================
    static createButton(scene, x, y, text, callback) {

        const container = scene.add.container(x, y)

        const bg = scene.add.rectangle(
            0,
            0,
            200,
            30,
            0x1a2aff
        ).setStrokeStyle(2, 0xffffff)

        const label = scene.add.text(
            0,
            0,
            text,
            {
                fontFamily: '"Press Start 2P"',
                fontSize: "14px",
                color: "#ffffff"
            }
        ).setOrigin(0.5)

        bg.setInteractive({ useHandCursor: true })

        // HOVER EFFECT
        bg.on("pointerover", () => {

            scene.tweens.add({
                targets: container,
                scale: 1.07,
                duration: 120
            })

            bg.setFillStyle(0x304fff)
        })

        // POINTER OUT
        bg.on("pointerout", () => {

            scene.tweens.add({
                targets: container,
                scale: 1,
                duration: 120
            })

            bg.setFillStyle(0x1a2aff)
        })

        // CLICK
        bg.on("pointerdown", callback)

        container.add([bg, label])

        return container
    }

}