export default class MenuScene extends Phaser.Scene {

    constructor() {
        super("MenuScene")
    }

    preload() {
        this.load.image('background', 'assets/images/background/background-2.png')
        this.load.image('spaceship', 'assets/images/entities/spaceship.png')
    }

    create() {
        const { width, height } = this.scale

        // this.spaceFar = this.add.tileSprite(width / 2, height / 2, width, height, "background")

        this.spaceNear = this.add.tileSprite(width / 2, height / 2, width, height, "background")
        // this.spaceNear.setAlpha(0.35)

        // TITLE
        this.title = this.add.text(width / 2, 120, "SPACE DODGE", {
            fontFamily: "Orbitron",
            fontSize: "48px",
            color: "#00eaff",
            stroke: "#001a33",
            strokeThickness: 6
        })
            .setOrigin(0.5)

        this.title.setShadow(0, 0, "#00eaff", 20, true, true)

        this.tweens.add({
            targets: this.title,
            y: 135,
            yoyo: true,
            repeat: -1,
            duration: 2000,
            ease: "Sine.easeInOut"
        })

        // SPACESHIP DEMO
        this.ship = this.physics.add.image(width / 2, height - 130, "spaceship")
        this.ship.setScale(0.45)
        // this.ship.setCollideWorldBounds(true)

        this.tweens.add({
            targets: this.ship,
            y: height - 120,
            yoyo: true,
            repeat: -1,
            duration: 1200,
            ease: "Sine.easeInOut"
        })

        // AUTO MOVE SHIP
        this.autoMoveEvent = this.time.addEvent({
            delay: 1200,
            loop: true,
            callback: () => {

                const x = Phaser.Math.Between(100, width - 100)

                this.tweens.add({
                    targets: this.ship,
                    x: x,
                    duration: 800,
                    ease: "Sine.easeInOut"
                })

            }
        })

        // MENU BUTTONS
        this.playBtn = this.createButton(width / 2, 320, "PLAY", () => {
            this.startGameTransition()
        })

        this.scoreBtn = this.createButton(width / 2, 380, "HIGH SCORE", () => {
            console.log("score")
        })

        // this.createButton(width / 2, 440, "SURVIVAL MODE", () => {
        //     console.log("Survival Mode Clicked")
        // })
    }

    update() {
        // SCROLL BACKGROUND
        // this.spaceFar.tilePositionY -= 0.5
        this.spaceNear.tilePositionY -= 1.5
    }

    createButton(x, y, text, callback) {

        const btn = this.add.text(x, y, text, {
            fontFamily: '"Press Start 2P"',
            fontSize: "20px",
            color: "#ffffff",
            backgroundColor: "#0b1d51",
            padding: { x: 30, y: 15 }
        })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })

        btn.setStroke("#00eaff", 2)

        btn.on("pointerover", () => {
            btn.setStyle({ backgroundColor: "#162e8f" })
            btn.setScale(1.05)
        })

        btn.on("pointerout", () => {
            btn.setStyle({ backgroundColor: "#0b1d51" })
            btn.setScale(1)
        })

        btn.on("pointerdown", callback)

        return btn
    }

    startGameTransition() {
        const { height } = this.scale

        // matikan auto movement
        if (this.autoMoveEvent) {
            this.autoMoveEvent.remove()
        }

        // stop tween yang sedang berjalan
        this.tweens.killTweensOf(this.ship)

        // disable button
        this.input.enabled = false

        // FADE UI
        this.tweens.add({
            targets: [this.title, this.playBtn, this.scoreBtn],
            alpha: 0,
            duration: 400
        })

        // SHIP TO CENTER
        this.time.delayedCall(300, () => {
            this.tweens.add({
                targets: this.ship,
                y: height / 2,
                duration: 700,
                ease: "Sine.easeInOut",

                onComplete: () => {
                    this.time.delayedCall(250, () => {
                        this.cameras.main.shake(200, 0.002)

                        this.tweens.add({
                            targets: this.cameras.main,
                            zoom: 1.1,
                            duration: 600,
                            yoyo: true
                        })

                        this.launchShip()
                    })
                }
            })
        })
    }

    launchShip() {
        this.tweens.add({
            targets: this.ship,
            y: -200,
            duration: 900,
            ease: "Cubic.easeIn",

            onComplete: () => {
                this.scene.start("GameScene", {
                    fromMenu: true
                })
            }
        })
    }
}