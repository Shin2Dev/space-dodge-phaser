// import Phaser
import Phaser from "phaser"
import Player from "../entities/Player"
import EnemySystem from "../systems/EnemySystem"
// import DifficultySystem from "../systems/DifficultySystem"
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

    // MEMBUAT OBJECT (PLAYER / ENEMY)
    create() {
        // AKTIFKAN KEMBALI PHYSICS
        this.physics.resume()

        this.initWorld()
        this.createPlayer()
        this.createEnemySystem()
        this.createWaveSystem()
        this.createScoreSystem()
        this.createGameState()
        this.setupCollisions()
    }

    // ======================
    // WORLD
    // ======================
    initWorld() {
        this.physics.world.setBounds(0, 0, GAME_WIDTH, GAME_HEIGHT)
    }

    // ======================
    // PLAYER
    // ======================
    createPlayer() {
        this.player = new Player(this, 400, 500);
    }

    // ======================
    // WAVE SYSTEM
    // ======================
    createWaveSystem() {
        this.waveSystem = new WaveSystem(this, this.enemySystem)
    }

    // ======================
    // CREATE ENEMY SYSTEM
    // ======================
    createEnemySystem() {
        this.enemySystem = new EnemySystem(this)
    }

    // ======================
    // CREATE SCORE SYSTEM -> UI
    // ======================
    createScoreSystem() {
        // MENAMBAHKAN SISTEM SKOR GAME
        this.scoreSystem = new ScoreSystem(this)
    }

    // ======================
    // COLLISION (INTERAKSI PLAYER DAN ENEMY)
    // ======================
    setupCollisions() {
        CollisionSystem.setup(this)
    }

    // ======================
    // GAME STATE SYSTEM
    // ======================
    createGameState() {
        this.gameState = new GameStateSystem(this)
    }

    // ======================
    // GAME LOOP
    // ======================
    update() {
        if (this.gameState.isGameOver) return

        this.player.updateMovements()
        this.enemySystem.update(
            this.player.sprite,
            this.scoreSystem
        )
    }
}