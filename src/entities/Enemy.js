import Phaser from "phaser"

export default class Enemy {

    constructor(scene, x, y, texture, scale) {

        this.scene = scene

        // MUSUH (KOTAK)
        this.sprite = scene.physics.add.image(
            x,
            y,
            texture
        )

        this.sprite.setScale(scale)

        // MENGAKTIFKAN PHYSICS MUSUH -> ARCADE PHYSICS
        // scene.physics.add.existing(this.sprite)
    }

    static spawn(scene, group, speed, type = "normal", x, y = 0) {
        // SET JENIS ENEMY
        let texture = "asteroid-normal"
        let scale = 0.5

        if (type === "zigzag") {
            texture = "asteroid-zigzag"
        }

        if (type === "hunter") {
            texture = "rocket-hunter"
            scale = 0.3
        }


        // MUSUH (KOTAK)
        const enemy = new Enemy(scene, x, y, texture, scale)

        // MENAMBAHKAN ENEMY KE GRUP -> SUPAYA ENEMY INI ENTITAS GEROMBOLAN
        group.add(enemy.sprite)

        // SET JATUH
        enemy.sprite.body.setVelocityY(speed)

        // BODY PHYSICS -> MENTAL
        enemy.sprite.body.setBounce(0.3)

        enemy.sprite.body.setVelocityX(
            Phaser.Math.Between(-30, 30)
        )

        // SIMPAN TYPE
        enemy.sprite.type = type

        // =================================
        // ZIGZAG ENEMY
        // =================================
        if (type === "zigzag") {
            enemy.sprite.zigzag = true
        }

        // =================================
        // HUNTER ENEMY
        // =================================
        if (type === "hunter") {
            enemy.sprite.hunter = true

            // rocket biasanya tidak muter random
            enemy.sprite.setAngularVelocity(0)
        } else {

            // asteroid muter random
            enemy.sprite.setAngularVelocity(
                Phaser.Math.Between(-120, 120)
            )
        }

        return enemy
    }

}