const PLAYER_SPEED = 300

export default class Player {
    constructor(scene, x, y) {
        this.scene = scene

        // PLAYER
        this.sprite = scene.add.rectangle(
            x, // posisi x
            y, // posisi y
            50,  // width
            50,  // height
            0x00ff00 // warna hijau
        )

        // MENGAKTIFKAN PHYSICS PLAYER -> ARCADE PHYSICS
        scene.physics.add.existing(this.sprite)

        // PLAYER TIDAK BISA KELUAR CANVAS
        this.sprite.body.setCollideWorldBounds(true)

        // MENAMBAHKAN INPUT KEYBOARD
        this.cursors = scene.input.keyboard.createCursorKeys()
    }

    // MEKANIK PERGERAKAN PLAYER
    updateMovements() {
        // SPEED UTAMA
        const speed = PLAYER_SPEED;

        // SET SUPAYA KETIKA TIDAK DIGERAKKAN, MAKA BERHENTI
        this.sprite.body.setVelocityX(0)

        // JIKA BERGERAK KE KIRI
        if (this.cursors.left.isDown) {
            this.sprite.body.setVelocityX(-speed)
        }

        // JIKA BERGERAK KE KANAN
        if (this.cursors.right.isDown) {
            this.sprite.body.setVelocityX(speed)
        }

    }
}