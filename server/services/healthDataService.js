exports.getMockHealthData = () => {
  return {
    heartRate: {
      resting: Math.floor(Math.random() * (80 - 60 + 1)) + 60,
      average: Math.floor(Math.random() * (100 - 70 + 1)) + 70
    },
    steps: Math.floor(Math.random() * (12000 - 3000 + 1)) + 3000,
    sleep: {
      hours: parseFloat((Math.random() * (9 - 4) + 4).toFixed(1)),
      quality: Math.floor(Math.random() * (10 - 4 + 1)) + 4
    },
    caloriesBurned: Math.floor(Math.random() * (3000 - 1800 + 1)) + 1800,
    source: ['Google Fit', 'Apple Health', 'Fitbit'][Math.floor(Math.random() * 3)]
  };
};
