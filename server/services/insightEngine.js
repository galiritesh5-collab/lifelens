exports.generateInsights = (dailyData, profile = {}) => {
  const insights = [];
  if (!dailyData || dailyData.length === 0) {
    return { wellnessScore: 0, insights: [{ category: "General", title: "Welcome", description: "No data available yet.", icon: "Activity" }], calculatedMetrics: {} };
  }

  const latest = dailyData[dailyData.length - 1];
  let { 
    sleepHours = 0, 
    steps = 0,
    exerciseMinutes = 0, 
    screenTime = 0, 
    studyHours = 0,
    workloadLevel = 5,
    caloriesConsumed = 0,
    caloriesBurned = 0,
    heartRate = 70,
    breathingRate = 14,
    waterIntake = 0,
    journalEntry = ''
  } = latest;

  const heightM = (profile.height || 170) / 100;
  const weight = profile.weight || 70;
  const bmi = weight / (heightM * heightM);

  // Auto-calculate metrics
  let calculatedStress = Math.min(10, Math.max(1, Math.round(
    (workloadLevel * 0.4) + 
    (screenTime > 6 ? 2 : 0) + 
    (heartRate > 80 ? 2 : 0) + 
    (breathingRate > 18 ? 2 : 0)
  )));

  let calculatedEnergy = Math.min(10, Math.max(1, Math.round(
    (sleepHours >= 7 ? 4 : sleepHours < 5 ? 1 : 2) + 
    (caloriesConsumed >= (caloriesBurned || 2000) ? 2 : 1) + 
    (waterIntake >= 2 ? 2 : 0) +
    (exerciseMinutes >= 20 ? 2 : 0)
  )));

  let calculatedSleepQuality = Math.min(10, Math.max(1, Math.round(
    (sleepHours >= 7 ? 5 : sleepHours < 5 ? 2 : 3) +
    (calculatedStress < 5 ? 3 : 1) +
    (exerciseMinutes >= 20 ? 2 : 0)
  )));

  let calculatedProductivity = Math.min(10, Math.max(1, Math.round(
    (calculatedEnergy * 0.4) +
    ((10 - calculatedStress) * 0.4) +
    (workloadLevel * 0.2)
  )));

  // 1. Calorie Analysis
  const estimatedBurn = caloriesBurned || (2000 + (exerciseMinutes * 8));
  if (caloriesConsumed > estimatedBurn) {
    insights.push({ category: "Activity & Nutrition", title: "Caloric Surplus", description: "Your calorie intake exceeded calories burned today.", icon: "Flame", recommendation: "A small evening walk might help balance things out!" });
  } else if (caloriesConsumed > 0 && caloriesConsumed < estimatedBurn - 500) {
    insights.push({ category: "Activity & Nutrition", title: "Caloric Deficit", description: "Low calorie intake may reduce energy levels.", icon: "Battery", recommendation: "Your engine needs fuel to run optimally." });
  }
  if (exerciseMinutes > 0) {
    insights.push({ category: "Activity & Nutrition", title: "Active Burn", description: `Your exercise helped burn active calories successfully.`, icon: "Flame", recommendation: "Keep that momentum going!" });
  }

  // 2. Health Insights
  if (bmi >= 18.5 && bmi <= 24.9) {
    insights.push({ category: "Physical Health", title: "BMI Status", description: "Your BMI indicates a healthy weight range.", icon: "Heart", recommendation: "You're rocking a balanced physical state." });
  } else if (bmi > 25) {
    insights.push({ category: "Physical Health", title: "BMI Status", description: "Your BMI suggests looking into personalized nutrition plans.", icon: "Activity", recommendation: "Small, consistent diet tweaks go a long way." });
  }
  
  if (heartRate > 80) {
    insights.push({ category: "Physical Health", title: "Heart Rate", description: "Elevated heart rate may indicate physical exertion or stress.", icon: "Activity", recommendation: "Take a few deep breaths and see if it lowers." });
  } else if (heartRate > 0 && heartRate <= 60) {
    insights.push({ category: "Physical Health", title: "Resting Heart Rate", description: "Your low resting heart rate indicates good cardiovascular fitness.", icon: "Heart", recommendation: "Your heart is running very efficiently!" });
  } else if (heartRate > 0) {
    insights.push({ category: "Physical Health", title: "Heart Rate", description: "Your heart rate is within a healthy resting range.", icon: "Heart", recommendation: "Keep up the great cardiovascular health." });
  }

  // 3. Breathing & Stress
  if (breathingRate > 18) {
    insights.push({ category: "Mental State", title: "Respiratory Rate", description: "Breathing rate suggests possible stress or physical activity.", icon: "Brain", recommendation: "Inhale for 4 seconds, exhale for 4 seconds." });
  }
  if (calculatedStress > 7 && screenTime > 6) {
    insights.push({ category: "Mental State", title: "Digital Strain", description: "Long screen time is likely contributing to your elevated stress.", icon: "AlertTriangle", recommendation: "Your brain deserves a break. Step away from the screen." });
  } else if (calculatedStress <= 4) {
    insights.push({ category: "Mental State", title: "Stress Level", description: "You're managing your stress effectively today.", icon: "Smile", recommendation: "Whatever you're doing for your mental health is working." });
  }

  // 4. Activity Insights
  if (exerciseMinutes >= 30 || steps > 8000) {
    insights.push({ category: "Physical Health", title: "Movement Patterns", description: "Regular activity contributes to better metabolic health.", icon: "Activity", recommendation: "Great job keeping your body in motion." });
  } else if (steps > 0 && steps < 3000) {
    insights.push({ category: "Physical Health", title: "Sedentary Alert", description: "Your step count today is lower than average.", icon: "Battery", recommendation: "Maybe take a short walk — your legs are getting bored." });
  }

  if (waterIntake > 0 && waterIntake < 1.5) {
    insights.push({ category: "Physical Health", title: "Hydration", description: "Your water intake is slightly low today.", icon: "Activity", recommendation: "Hydrate! Your body is basically a walking water bottle." });
  }

  // 5. Productivity Analysis
  if (workloadLevel > 7 && calculatedEnergy < 5) {
     insights.push({ category: "Productivity Patterns", title: "Burnout Risk", description: "High workload combined with low energy may affect productivity.", icon: "AlertTriangle", recommendation: "Prioritize your tasks and try resting early tonight." });
  } else if (calculatedProductivity >= 7) {
     insights.push({ category: "Productivity Patterns", title: "Flow State", description: "Your balanced energy and managed stress are supporting great focus.", icon: "CheckCircle", recommendation: "Ride the wave of productivity, but remember to take micro-breaks." });
  }

  if (journalEntry && journalEntry.length > 10) {
     insights.push({ category: "Mental State", title: "Expression", description: "Journaling your thoughts helps process emotions and reduces stress.", icon: "Brain", recommendation: "Keep writing! It clears the mind beautifully." });
  }

  // Base fallback
  if (insights.length < 3) {
      insights.push({ category: "General", title: "Baseline Maintained", description: "Consistency is key. Keep logging data to uncover more patterns.", icon: "Activity", recommendation: "Every data point brings better awareness." });
  }

  const finalInsights = insights.slice(0, 10);

  // Food Suggestions logic
  const foodSuggestions = [];
  if (calculatedEnergy < 5) {
    foodSuggestions.push({ title: "Energy Boost", description: "Low energy detected. You may benefit from an energy-boosting snack like bananas, oats, or nuts." });
  }
  if (exerciseMinutes >= 30 || steps >= 8000) {
    foodSuggestions.push({ title: "Muscle Recovery", description: "High activity today! We recommend protein foods like yogurt, lean meats, or protein shakes to repair muscles." });
  }
  if (calculatedStress >= 6) {
    foodSuggestions.push({ title: "Stress Relief", description: "Stress levels are elevated. Recommend calming foods and drinks like dark chocolate or green tea." });
  }
  if (foodSuggestions.length === 0) {
    foodSuggestions.push({ title: "Balanced Diet", description: "You are having a balanced day! Keep enjoying a mix of complex carbs, healthy fats, and proteins." });
  }

  const wellnessScore = Math.round(
    (calculatedSleepQuality * 0.3 * 10) + 
    (Math.min(exerciseMinutes / 60, 1) * 20) + 
    (calculatedProductivity * 0.2 * 10) + 
    (Math.max((10 - calculatedStress)/10, 0) * 15) + 
    15 // Base nutrition dummy
  );

  return {
    wellnessScore,
    insights: finalInsights,
    calculatedMetrics: {
      sleepQuality: calculatedSleepQuality,
      stressLevel: calculatedStress,
      energyLevel: calculatedEnergy,
      productivity: calculatedProductivity,
      bmi: bmi.toFixed(1)
    },
    foodSuggestions
  };
};
