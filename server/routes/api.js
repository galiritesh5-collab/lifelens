const express = require('express');
const fs = require('fs');
const path = require('path');
const { getMockHealthData } = require('../services/healthDataService');
const { generateInsights } = require('../services/insightEngine');

const router = express.Router();
const dbPath = path.join(__dirname, '../data/db.json');

const readDB = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return { profile: {}, dailyData: [] };
  }
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
};

router.post('/profile', (req, res) => {
  const db = readDB();
  db.profile = { ...db.profile, ...req.body };
  writeDB(db);
  res.json({ message: 'Profile updated successfully', profile: db.profile });
});

router.get('/profile', (req, res) => {
  res.json(readDB().profile || {});
});

router.post('/daily-data', (req, res) => {
  const db = readDB();
  const rawEntry = { id: Date.now().toString(), date: new Date().toISOString(), ...req.body };
  const { calculatedMetrics } = generateInsights([rawEntry], db.profile);
  const entry = { ...rawEntry, ...calculatedMetrics };
  db.dailyData.push(entry);
  writeDB(db);
  res.json({ message: 'Daily data logged successfully', entry });
});

router.get('/insights', (req, res) => {
  const db = readDB();
  const { wellnessScore, insights, calculatedMetrics } = generateInsights(db.dailyData, db.profile);
  res.json({ wellnessScore, insights, recentData: { ...db.dailyData[db.dailyData.length - 1], ...calculatedMetrics } });
});

router.get('/trends', (req, res) => {
  const db = readDB();
  res.json(db.dailyData);
});

router.get('/health/import', (req, res) => {
  res.json(getMockHealthData());
});

router.post('/demo-data', (req, res) => {
  const db = readDB();
  const mockData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    mockData.push({
      id: Date.now().toString() + i,
      date: d.toISOString(),
      sleepHours: parseFloat((Math.random() * (9 - 4) + 4).toFixed(1)),
      sleepQuality: Math.floor(Math.random() * 7) + 4,
      steps: Math.floor(Math.random() * 10000) + 2000,
      exerciseMinutes: Math.floor(Math.random() * 60),
      screenTime: parseFloat((Math.random() * (10 - 2) + 2).toFixed(1)),
      studyHours: parseFloat((Math.random() * (8 - 1) + 1).toFixed(1)),
      workloadLevel: Math.floor(Math.random() * 10) + 1,
      productivity: Math.floor(Math.random() * 10) + 1,
      stressLevel: Math.floor(Math.random() * 10) + 1,
      mood: ['happy', 'stressed', 'tired', 'energetic', 'anxious', 'calm'][Math.floor(Math.random() * 6)],
      energyLevel: Math.floor(Math.random() * 10) + 1,
      caloriesConsumed: Math.floor(Math.random() * (3000 - 1800 + 1)) + 1800,
      waterIntake: parseFloat((Math.random() * (4 - 1) + 1).toFixed(1))
    });
  }
  db.dailyData = mockData;
  db.profile = { age: 20, gender: 'Non-binary', height: 175, weight: 70, activityLevel: 'Moderate', medicalConditions: 'None' };
  writeDB(db);
  res.json({ message: 'Demo data generated', count: mockData.length });
});

module.exports = router;
