// INTERAKSI PLAYER VS ENEMY -> COLLISION
export default class CollisionSystem {
    static setup(scene) {
        scene.physics.add.overlap(
            scene.player.sprite,
            scene.enemySystem.enemies,
            () => {
                scene.gameState.gameOver()
            },
            null,
            scene
        )
    }
}