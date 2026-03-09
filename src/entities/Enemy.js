import Phaser from "phaser"

export default class Enemy {

    constructor(scene, x, y) {

        this.scene = scene

        // MUSUH (KOTAK)
        this.sprite = scene.add.rectangle(
            x,
            y,
            50,
            50,
            0xff0000
        )

        // MENGAKTIFKAN PHYSICS MUSUH -> ARCADE PHYSICS
        scene.physics.add.existing(this.sprite)
    }

    static spawn(scene, group, speed, type = "normal") {
        // POSISI MUSUH SPAWN, DAN RANDOM
        const x = Phaser.Math.Between(50, 750)

        // MUSUH (KOTAK)
        const enemy = new Enemy(scene, x, 0)

        // MENAMBAHKAN ENEMY KE GRUP -> SUPAYA ENEMY INI ENTITAS GEROMBOLAN
        group.add(enemy.sprite)

        // SET JATUH
        enemy.sprite.body.setVelocityY(speed)

        // SET JENIS ENEMY
        enemy.sprite.type = type

        if (type === "zigzag") {
            enemy.sprite.zigzag = true
            enemy.sprite.fillColor = 0xffff00
        }

        if (type === "hunter") {
            enemy.sprite.hunter = true
            enemy.sprite.fillColor = 0xaa00ff
        }

        return enemy
    }

}