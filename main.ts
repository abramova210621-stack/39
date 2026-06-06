player.onChat("Start", function () {
    gameplay.timeSet(gameplay.time(NIGHT))
    blocks.fill(
        RED_WOOL,
        pos(15, 12, 34),
        pos(16, 13, 35),
        FillOperation.Replace
    )
    player.teleport(pos(18, 15, 37))
    agent.teleportToPlayer()
    gameplay.setDifficulty(HARD)
    gameplay.setGameMode(
        SURVIVAL,
        mobs.target(LOCAL_PLAYER)
    )
    mobs.spawn(mobs.monster(ZOMBIE), pos(18, 15, 37))
    mobs.spawn(mobs.monster(SKELETON), pos(18, 15, 37))
    mobs.spawn(mobs.monster(SPIDER), pos(18, 15, 37))
    mobs.spawn(mobs.monster(PIG_ZOMBIE), pos(18, 15, 37))
    mobs.spawn(mobs.monster(SLIME), pos(18, 15, 37))
    mobs.spawn(mobs.monster(ENDERMAN), pos(18, 15, 37))
    mobs.spawn(mobs.monster(SILVERFISH), pos(18, 15, 37))
    mobs.spawn(mobs.monster(CAVE_SPIDER), pos(18, 15, 37))
    mobs.spawn(mobs.monster(BLAZE), pos(18, 15, 37))
    mobs.spawn(mobs.monster(LAVA_SLIME), pos(18, 15, 37))
    mobs.spawn(mobs.monster(ZOMBIE_VILLAGER), pos(18, 15, 37))
    mobs.spawn(mobs.monster(WITCH), pos(18, 15, 37))
    mobs.spawn(mobs.monster(STRAY), pos(18, 15, 37))
    mobs.spawn(mobs.monster(HUSK), pos(18, 15, 37))
    mobs.spawn(mobs.monster(WITHER_SKELETON), pos(18, 15, 37))
    mobs.spawn(mobs.monster(ENDERMITE), pos(18, 15, 37))
    mobs.spawn(mobs.monster(SHULKER), pos(18, 15, 37))
    mobs.spawn(mobs.monster(VINDICATOR), pos(18, 15, 37))
    mobs.spawn(mobs.monster(PHANTOM), pos(18, 15, 37))
    mobs.spawn(mobs.monster(RAVAGER), pos(18, 15, 37))
    mobs.spawn(mobs.monster(EVOKER), pos(18, 15, 37))
    mobs.spawn(mobs.monster(EVOKER), pos(18, 15, 37))
})

