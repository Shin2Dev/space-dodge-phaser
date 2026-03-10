// IMPORT
import Phaser from "phaser"
import GameScene from "./scenes/GameScene"
import MenuScene from "./scenes/MenuScene"

const WIDTH = 800;
const HEIGHT = 600;

// CONFIG
const config = {
    // Tipe Rendering -> WebGL / Canvas
    type: Phaser.AUTO,

    // Ukuran Canvas Game -> Tergantung resolusi / layar yang diinginkan.
    width: WIDTH,
    height: HEIGHT,

    // Digunakan untuk memasukkan canvas kedalam elemen HTML, jika tidak, maka otomatis ke body.
    parent: "game",

    // Sistem Physics (Untuk Bergerak).
    physics: {
        default: "arcade",

        // Untuk melihat arah gerakan / debug -> HITBOX
        arcade: {
            gravity: { y: 0 },
            debug: false,
            fps: 60,
            timeScale: 1,
        }
    },

    // Daftar untuk menjalankan GameScene
    scene: [MenuScene, GameScene]
}

// UTAMA: MENJALANKAN GAME PHASER
new Phaser.Game(config)