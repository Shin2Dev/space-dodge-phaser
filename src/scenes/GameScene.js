// import Phaser
import Phaser from "phaser"
import Player from "../entities/Player"
import EnemySystem from "../systems/EnemySystem"
import ScoreSystem from "../systems/ScoreSystem"
import CollisionSystem from "../systems/CollisionSystem"
import GameStateSystem from "../systems/GameStateSystem"
import WaveSystem from "../systems/WaveSystem"
import { GAME_WIDTH, GAME_HEIGHT } from "../constants/GameConfig"

// SCENE UTAMA GAME
export default class GameScene extends Phaser.Scene {

    constructor() {
        super("GameScene")
    }

    // ======================
    // LOAD ASSETS
    // ======================
    preload() {

        // BACKGROUND
        this.load.image('background', 'assets/images/background/background-2.png')

        // PLAYER
        this.load.image('spaceship', 'assets/images/entities/spaceship.png')

        // ENEMIES
        this.load.image('asteroid-normal', 'assets/images/entities/asteroid-1.png')
        this.load.image('asteroid-zigzag', 'assets/images/entities/asteroid-2.png')
        this.load.image('rocket-hunter', 'assets/images/entities/rocket-hunter.png')

        // EXPLOSION SPRITESHEET
        this.load.spritesheet(
            'explosion',
            'assets/images/entities/explosion.png',
            {
                frameWidth: 128,
                frameHeight: 128
            }
        )
    }

    // ======================
    // DATA DARI MENU SCENE
    // ======================
    init(data) {
        this.fromMenu = data.fromMenu || false
    }

    // ======================
    // CREATE OBJECT
    // ======================
    create() {

        const { width, height } = this.scale

        // CAMERA FADE
        this.cameras.main.fadeIn(400)

        // BACKGROUND SPACE
        this.background = this.add.tileSprite(
            width / 2,
            height / 2,
            width,
            height,
            'background'
        )

        // EXPLOSION ANIMATION
        this.anims.create({
            key: 'explode',
            frames: this.anims.generateFrameNumbers('explosion', {
                start: 0,
                end: 5
            }),
            frameRate: 12,
            hideOnComplete: true
        })

        // ======================
        // WORLD BOUNDS
        // ======================
        this.initWorld()

        // ======================
        // PLAYER
        // ======================
        this.createPlayer()

        // ======================
        // INTRO TRANSITION
        // ======================
        if (this.fromMenu) {

            // SPAWN PLAYER DARI ATAS
            this.player.sprite.setPosition(width / 2, height + 100)

            // MAIN INTRO ANIMATION
            this.playIntroAnimation()

        } else {

            // POSISI NORMAL
            this.player.sprite.setPosition(width / 2, height - 120)

        }

        // ======================
        // SYSTEMS
        // ======================
        this.createEnemySystem()
        this.createWaveSystem()
        this.createScoreSystem()
        this.createGameState()

        // ======================
        // COLLISIONS
        // ======================
        this.setupCollisions()

    }

    // ======================
    // CREATE EXPLOSION
    // ======================
    createExplosion(x, y) {

        const explosion = this.add.sprite(x, y, 'explosion')
        explosion.play('explode')

    }

    // ======================
    // INTRO ANIMATION (TRANSITION DARI MENU)
    // ======================
    playIntroAnimation() {
        const { height } = this.scale
        this.cameras.main.setZoom(1.2)

        this.tweens.add({
            targets: this.cameras.main,
            zoom: 1,
            duration: 800
        })

        // pause physics supaya enemy belum spawn
        this.physics.pause()
        this.tweens.add({
            targets: this.player.sprite,

            // posisi akhir gameplay
            y: height - 120,
            duration: 900,
            ease: "Cubic.easeOut",

            onComplete: () => {

                // delay kecil supaya terasa smooth
                this.time.delayedCall(250, () => {
                    this.physics.resume()
                })
            }
        })
    }

    // ======================
    // WORLD
    // ======================
    initWorld() {

        this.physics.world.setBounds(
            0,
            0,
            GAME_WIDTH,
            GAME_HEIGHT
        )

    }

    // ======================
    // PLAYER
    // ======================
    createPlayer() {

        // PLAYER CLASS MENGHANDLE SPRITE SENDIRI
        this.player = new Player(
            this,
            400,
            500,
            'spaceship'
        )

    }

    // ======================
    // ENEMY SYSTEM
    // ======================
    createEnemySystem() {

        this.enemySystem = new EnemySystem(this)

    }

    // ======================
    // WAVE SYSTEM
    // ======================
    createWaveSystem() {

        this.waveSystem = new WaveSystem(
            this,
            this.enemySystem
        )

    }

    // ======================
    // SCORE SYSTEM
    // ======================
    createScoreSystem() {

        this.scoreSystem = new ScoreSystem(this)

    }

    // ======================
    // COLLISION SYSTEM
    // ======================
    setupCollisions() {

        CollisionSystem.setup(this)

    }

    // ======================
    // GAME STATE
    // ======================
    createGameState() {

        this.gameState = new GameStateSystem(this)

    }

    // ======================
    // GAME LOOP
    // ======================
    update() {

        if (this.gameState.isGameOver) return

        // BACKGROUND SCROLL
        this.background.tilePositionY -= 4

        // PLAYER MOVEMENT
        this.player.updateMovements()

        // ENEMY SYSTEM UPDATE
        this.enemySystem.update(
            this.player.sprite,
            this.scoreSystem
        )

    }

}