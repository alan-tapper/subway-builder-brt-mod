// BRT Mod for Subway Builder
(function () {
    const api = window.SubwayBuilderAPI;

    // Log when mod loads
    console.log('[BRT] Loaded!');

    // Show a notification when the game starts
    api.hooks.onGameInit(() => {
        api.ui.showNotification('BRT Mod is active!', 'success');
    });

    window.SubwayBuilderAPI.trains.registerTrainType({
        id: 'brt-standard',
        name: 'Bus Rapid Transit',
        description: 'Enhanced bus service with dedicated lanes and signal priority',
        stats: {
            maxAcceleration: 1.2,
            maxDeceleration: 1.3,
            maxSpeed: 25, // m/s (~55 mph)
            maxSpeedLocalStation: 25,
            capacityPerCar: 70,
            carLength: 12,
            minCars: 1,
            maxCars: 2,
            carsPerCarSet: 1,
            carCost: 750_000,
            trainWidth: 2.5,
            minStationLength: 25,
            maxStationLength: 30,
            baseTrackCost: 10_000,
            baseStationCost: 1_000_000,
            trainOperationalCostPerHour: 50,
            carOperationalCostPerHour: 100,
            scissorsCrossoverCost: 500_000
        },
        compatibleTrackTypes: ['brt'],
        appearance: {
            color: '#8b5cf6'
        },
        allowAtGradeRoadCrossing: true
    });
})();