//Titan
Blocks.titan.ammoTypes.get(Items.thorium).hitEffect = Fx.titanExplosion;
Blocks.titan.ammoTypes.get(Items.oxide).hitEffect = Fx.titanExplosion;
Blocks.titan.ammoTypes.get(Items.carbide).hitEffect = Fx.titanExplosion;

//Scathe
Blocks.scathe.ammoTypes.get(Items.carbide).hitEffect = Fx.scatheExplosion;
Blocks.scathe.ammoTypes.get(Items.phaseFabric).hitEffect = Fx.scatheExplosion;
Blocks.scathe.ammoTypes.get(Items.surgeAlloy).hitEffect = Fx.scatheExplosion;

Events.on(ClientLoadEvent, e => {
    const scatheAmmo = [Items.carbide, Items.phaseFabric, Items.surgeAlloy];

    scatheAmmo.forEach(item => {
        const bullet = Blocks.scathe.ammoTypes.get(item);
        if(!bullet) return;

        bullet.shootEffect = Fx.none;
        bullet.smokeEffect = Fx.none;
        bullet.hitEffect = Fx.none;
        bullet.despawnEffect = Fx.none;
        bullet.trailEffect = Fx.none;


        if(bullet.spawnUnit){
            const unit = bullet.spawnUnit;
            unit.trailLength = 0;
            unit.engineSize = 0;
            unit.abilities.clear();
        }
    });
});
