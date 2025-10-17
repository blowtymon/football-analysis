// Mock data for the football analytics platform

export const teams = [
  {
    id: 1,
    name: "Manchester United",
    logo: "🔴",
    wins: 18,
    draws: 6,
    losses: 4,
    goalsFor: 52,
    goalsAgainst: 28,
    points: 60,
    form: ["W", "W", "D", "W", "L"],
    formation: "4-2-3-1",
    avgPossession: 48.2,
    shotsPerGame: 12.4,
    passAccuracy: 84.3,
    defensiveLine: "Medium",
    pressingIntensity: "High",
    tacticalStyle: "Counter-attacking",
    homeRecord: { wins: 12, draws: 2, losses: 1 },
    awayRecord: { wins: 6, draws: 4, losses: 3 },
    xG: 45.2,
    xGA: 32.1,
    setPieceGoals: 8,
    cleanSheets: 12,
    bigChancesCreated: 28,
    bigChancesMissed: 15,
  },
  {
    id: 2,
    name: "Liverpool FC",
    logo: "🔴",
    wins: 20,
    draws: 5,
    losses: 3,
    goalsFor: 65,
    goalsAgainst: 22,
    points: 65,
    form: ["W", "W", "W", "D", "W"],
    formation: "4-3-3",
    avgPossession: 58.7,
    shotsPerGame: 16.8,
    passAccuracy: 87.1,
    defensiveLine: "High",
    pressingIntensity: "Very High",
    tacticalStyle: "High pressing",
    homeRecord: { wins: 13, draws: 1, losses: 1 },
    awayRecord: { wins: 7, draws: 4, losses: 2 },
    xG: 62.3,
    xGA: 25.8,
    setPieceGoals: 12,
    cleanSheets: 15,
    bigChancesCreated: 42,
    bigChancesMissed: 18,
  },
  {
    id: 3,
    name: "Chelsea FC",
    logo: "🔵",
    wins: 16,
    draws: 8,
    losses: 4,
    goalsFor: 48,
    goalsAgainst: 25,
    points: 56,
    form: ["D", "W", "W", "D", "W"],
    formation: "3-4-3",
    avgPossession: 55.1,
    shotsPerGame: 14.2,
    passAccuracy: 85.6,
    defensiveLine: "Medium",
    pressingIntensity: "Medium",
    tacticalStyle: "Possession-based",
    homeRecord: { wins: 10, draws: 3, losses: 2 },
    awayRecord: { wins: 6, draws: 5, losses: 2 },
    xG: 51.7,
    xGA: 28.4,
    setPieceGoals: 9,
    cleanSheets: 13,
    bigChancesCreated: 35,
    bigChancesMissed: 22,
  },
  {
    id: 4,
    name: "Arsenal FC",
    logo: "🔴",
    wins: 19,
    draws: 4,
    losses: 5,
    goalsFor: 58,
    goalsAgainst: 30,
    points: 61,
    form: ["W", "L", "W", "W", "W"],
    formation: "4-3-3",
    avgPossession: 56.8,
    shotsPerGame: 15.1,
    passAccuracy: 86.2,
    defensiveLine: "High",
    pressingIntensity: "High",
    tacticalStyle: "Attacking",
    homeRecord: { wins: 11, draws: 2, losses: 2 },
    awayRecord: { wins: 8, draws: 2, losses: 3 },
    xG: 54.9,
    xGA: 31.2,
    setPieceGoals: 11,
    cleanSheets: 11,
    bigChancesCreated: 38,
    bigChancesMissed: 19,
  },
];

export const players = [
  {
    id: 1,
    name: "Marcus Rashford",
    team: "Manchester United",
    position: "Forward",
    goals: 22,
    assists: 8,
    rating: 8.5,
    matches: 28,
    minutesPlayed: 2450,
    age: 26,
    nationality: "England",
    marketValue: 85,
    xG: 18.7,
    xA: 6.2,
    shotsPerGame: 3.2,
    keyPasses: 1.8,
    dribblesPerGame: 2.1,
    passAccuracy: 78.4,
    aerialDuelsWon: 1.2,
    tacklesPerGame: 0.8,
    interceptionsPerGame: 0.5,
    strengths: ["Pace", "Finishing", "Counter-attacks"],
    weaknesses: ["Aerial ability", "Defensive contribution"],
    preferredFoot: "Right",
    height: 180,
    weight: 70,
    contractExpiry: "2028",
    injuryHistory: ["Minor hamstring strain - 2 weeks"],
    performanceTrend: "Improving",
    heatmapData: {
      leftWing: 35,
      center: 25,
      rightWing: 40
    }
  },
  {
    id: 2,
    name: "Mohamed Salah",
    team: "Liverpool FC",
    position: "Forward",
    goals: 28,
    assists: 12,
    rating: 9.2,
    matches: 28,
    minutesPlayed: 2520,
    age: 31,
    nationality: "Egypt",
    marketValue: 120,
    xG: 24.3,
    xA: 9.8,
    shotsPerGame: 4.1,
    keyPasses: 2.3,
    dribblesPerGame: 2.8,
    passAccuracy: 82.1,
    aerialDuelsWon: 0.9,
    tacklesPerGame: 1.2,
    interceptionsPerGame: 0.7,
    strengths: ["Finishing", "Dribbling", "Speed"],
    weaknesses: ["Aerial duels", "Defensive work"],
    preferredFoot: "Left",
    height: 175,
    weight: 71,
    contractExpiry: "2025",
    injuryHistory: [],
    performanceTrend: "Consistent",
    heatmapData: {
      leftWing: 20,
      center: 30,
      rightWing: 50
    }
  },
  {
    id: 3,
    name: "Kevin De Bruyne",
    team: "Manchester City",
    position: "Midfielder",
    goals: 10,
    assists: 18,
    rating: 8.8,
    matches: 25,
    minutesPlayed: 2150,
    age: 32,
    nationality: "Belgium",
    marketValue: 100,
    xG: 8.7,
    xA: 15.4,
    shotsPerGame: 2.8,
    keyPasses: 3.7,
    dribblesPerGame: 1.9,
    passAccuracy: 89.2,
    aerialDuelsWon: 1.1,
    tacklesPerGame: 1.8,
    interceptionsPerGame: 1.2,
    strengths: ["Passing", "Vision", "Set pieces"],
    weaknesses: ["Defensive positioning", "Aerial ability"],
    preferredFoot: "Right",
    height: 181,
    weight: 68,
    contractExpiry: "2025",
    injuryHistory: ["Hamstring injury - 6 weeks"],
    performanceTrend: "Stable",
    heatmapData: {
      leftWing: 15,
      center: 70,
      rightWing: 15
    }
  },
  {
    id: 4,
    name: "Bukayo Saka",
    team: "Arsenal FC",
    position: "Winger",
    goals: 15,
    assists: 14,
    rating: 8.6,
    matches: 28,
    minutesPlayed: 2480,
    age: 22,
    nationality: "England",
    marketValue: 110,
    xG: 12.8,
    xA: 11.6,
    shotsPerGame: 2.9,
    keyPasses: 2.1,
    dribblesPerGame: 2.4,
    passAccuracy: 85.7,
    aerialDuelsWon: 0.8,
    tacklesPerGame: 1.5,
    interceptionsPerGame: 0.9,
    strengths: ["Versatility", "Work rate", "Crossing"],
    weaknesses: ["Physical strength", "Aerial duels"],
    preferredFoot: "Left",
    height: 178,
    weight: 65,
    contractExpiry: "2027",
    injuryHistory: [],
    performanceTrend: "Rising",
    heatmapData: {
      leftWing: 60,
      center: 25,
      rightWing: 15
    }
  },
];

export const matches = [
  {
    id: 1,
    homeTeam: "Manchester United",
    awayTeam: "Liverpool FC",
    homeScore: 2,
    awayScore: 1,
    date: "2024-10-10",
    status: "completed",
    possession: { home: 48, away: 52 },
    shots: { home: 14, away: 18 },
  },
  {
    id: 2,
    homeTeam: "Chelsea FC",
    awayTeam: "Arsenal FC",
    homeScore: 2,
    awayScore: 2,
    date: "2024-10-11",
    status: "completed",
    possession: { home: 55, away: 45 },
    shots: { home: 16, away: 12 },
  },
  {
    id: 3,
    homeTeam: "Manchester United",
    awayTeam: "Chelsea FC",
    homeScore: null,
    awayScore: null,
    date: "2025-10-20",
    status: "upcoming",
    possession: null,
    shots: null,
  },
  {
    id: 4,
    homeTeam: "Arsenal FC",
    awayTeam: "Liverpool FC",
    homeScore: null,
    awayScore: null,
    date: "2025-10-22",
    status: "upcoming",
    possession: null,
    shots: null,
  },
];

export const performanceData = [
  { month: "Aug", wins: 3, draws: 1, losses: 0 },
  { month: "Sep", wins: 4, draws: 0, losses: 1 },
  { month: "Oct", wins: 3, draws: 2, losses: 0 },
  { month: "Nov", wins: 4, draws: 1, losses: 1 },
  { month: "Dec", wins: 2, draws: 1, losses: 1 },
  { month: "Jan", wins: 2, draws: 1, losses: 1 },
];

export const statsOverview = {
  totalMatches: 28,
  totalGoals: 184,
  avgPossession: 52.3,
  topScorer: "Mohamed Salah",
};

// ML Insights and Predictions
export const mlInsights = {
  teamPerformancePredictions: [
    {
      team: "Liverpool FC",
      prediction: "Championship favorite",
      confidence: 87,
      keyFactors: ["High xG conversion", "Strong defensive record", "Consistent form"],
      next5Matches: ["W", "W", "D", "W", "W"],
      riskFactors: ["Injury to key players", "Fixture congestion"]
    },
    {
      team: "Arsenal FC",
      prediction: "Top 4 finish",
      confidence: 78,
      keyFactors: ["Young squad development", "Strong home record", "Attacking efficiency"],
      next5Matches: ["W", "L", "W", "W", "D"],
      riskFactors: ["Away form inconsistency", "Defensive lapses"]
    },
    {
      team: "Manchester United",
      prediction: "Top 6 finish",
      confidence: 65,
      keyFactors: ["Counter-attacking strength", "Individual quality", "Home advantage"],
      next5Matches: ["D", "W", "L", "W", "D"],
      riskFactors: ["Possession struggles", "Midfield creativity", "Away form"]
    },
    {
      team: "Chelsea FC",
      prediction: "Top 6 finish",
      confidence: 72,
      keyFactors: ["Solid defense", "Possession control", "Set piece threat"],
      next5Matches: ["W", "D", "W", "D", "W"],
      riskFactors: ["Goal scoring efficiency", "Injury concerns"]
    }
  ],
  playerValuePredictions: [
    {
      player: "Mohamed Salah",
      currentValue: 120,
      predictedValue: 135,
      trend: "Rising",
      factors: ["Age factor", "Contract situation", "Performance consistency"]
    },
    {
      player: "Bukayo Saka",
      currentValue: 110,
      predictedValue: 150,
      trend: "Rising",
      factors: ["Young age", "Versatility", "English premium"]
    },
    {
      player: "Kevin De Bruyne",
      currentValue: 100,
      predictedValue: 85,
      trend: "Declining",
      factors: ["Age factor", "Injury history", "Contract expiry"]
    }
  ],
  matchPredictions: [
    {
      homeTeam: "Manchester United",
      awayTeam: "Chelsea FC",
      homeWinProbability: 35,
      drawProbability: 30,
      awayWinProbability: 35,
      predictedScore: "1-1",
      keyInsights: ["Both teams strong defensively", "Low scoring expected", "Set pieces crucial"],
      bettingRecommendation: "Under 2.5 goals"
    },
    {
      homeTeam: "Arsenal FC",
      awayTeam: "Liverpool FC",
      homeWinProbability: 40,
      drawProbability: 25,
      awayWinProbability: 35,
      predictedScore: "2-1",
      keyInsights: ["High tempo expected", "Both teams attacking", "Home advantage factor"],
      bettingRecommendation: "Over 2.5 goals"
    }
  ]
};

// Tactical Analysis Data
export const tacticalAnalysis = {
  formations: {
    "4-3-3": {
      popularity: 45,
      effectiveness: 8.2,
      teams: ["Liverpool FC", "Arsenal FC"],
      strengths: ["Width", "Pressing", "Counter-attacks"],
      weaknesses: ["Central midfield", "Defensive transitions"]
    },
    "4-2-3-1": {
      popularity: 30,
      effectiveness: 7.8,
      teams: ["Manchester United"],
      strengths: ["Creativity", "Defensive solidity", "Flexibility"],
      weaknesses: ["Isolation of striker", "Wing play"]
    },
    "3-4-3": {
      popularity: 25,
      effectiveness: 7.5,
      teams: ["Chelsea FC"],
      strengths: ["Wing-backs", "Possession", "Overloads"],
      weaknesses: ["Defensive line", "Counter-attacks"]
    }
  },
  pressingIntensity: {
    "Very High": {
      teams: ["Liverpool FC"],
      avgDistance: 45.2,
      successRate: 78,
      energyCost: "High",
      effectiveness: 8.5
    },
    "High": {
      teams: ["Manchester United", "Arsenal FC"],
      avgDistance: 38.7,
      successRate: 72,
      energyCost: "Medium-High",
      effectiveness: 7.8
    },
    "Medium": {
      teams: ["Chelsea FC"],
      avgDistance: 32.1,
      successRate: 68,
      energyCost: "Medium",
      effectiveness: 7.2
    }
  },
  setPieceAnalysis: {
    cornerKicks: {
      "Liverpool FC": { taken: 142, goals: 8, conversion: 5.6 },
      "Arsenal FC": { taken: 138, goals: 7, conversion: 5.1 },
      "Chelsea FC": { taken: 125, goals: 6, conversion: 4.8 },
      "Manchester United": { taken: 118, goals: 5, conversion: 4.2 }
    },
    freeKicks: {
      "Liverpool FC": { taken: 89, goals: 4, conversion: 4.5 },
      "Arsenal FC": { taken: 95, goals: 4, conversion: 4.2 },
      "Chelsea FC": { taken: 78, goals: 3, conversion: 3.8 },
      "Manchester United": { taken: 82, goals: 3, conversion: 3.7 }
    }
  }
};

// Advanced Performance Metrics
export const advancedMetrics = {
  xGData: [
    { team: "Liverpool FC", xG: 62.3, actualGoals: 65, overperformance: 2.7 },
    { team: "Arsenal FC", xG: 54.9, actualGoals: 58, overperformance: 3.1 },
    { team: "Chelsea FC", xG: 51.7, actualGoals: 48, underperformance: -3.7 },
    { team: "Manchester United", xG: 45.2, actualGoals: 52, overperformance: 6.8 }
  ],
  xGAData: [
    { team: "Liverpool FC", xGA: 25.8, actualConceded: 22, overperformance: 3.8 },
    { team: "Chelsea FC", xGA: 28.4, actualConceded: 25, overperformance: 3.4 },
    { team: "Arsenal FC", xGA: 31.2, actualConceded: 30, overperformance: 1.2 },
    { team: "Manchester United", xGA: 32.1, actualConceded: 28, overperformance: 4.1 }
  ],
  possessionEfficiency: [
    { team: "Liverpool FC", possession: 58.7, goalsPerPossession: 1.11, efficiency: 8.9 },
    { team: "Arsenal FC", possession: 56.8, goalsPerPossession: 1.02, efficiency: 8.2 },
    { team: "Chelsea FC", possession: 55.1, goalsPerPossession: 0.87, efficiency: 7.1 },
    { team: "Manchester United", possession: 48.2, goalsPerPossession: 1.08, efficiency: 8.7 }
  ]
};

// Scouting and Transfer Analysis
export const scoutingData = {
  emergingTalents: [
    {
      name: "Jude Bellingham",
      age: 20,
      position: "Midfielder",
      currentTeam: "Real Madrid",
      marketValue: 180,
      potential: 95,
      strengths: ["Passing", "Vision", "Leadership"],
      weaknesses: ["Defensive positioning"],
      recommendation: "World-class potential, expensive but worth it"
    },
    {
      name: "Eduardo Camavinga",
      age: 21,
      position: "Midfielder",
      currentTeam: "Real Madrid",
      marketValue: 90,
      potential: 92,
      strengths: ["Versatility", "Ball control", "Work rate"],
      weaknesses: ["Consistency", "Final third"],
      recommendation: "Excellent long-term investment"
    }
  ],
  transferTargets: [
    {
      player: "Erling Haaland",
      currentTeam: "Manchester City",
      position: "Striker",
      marketValue: 200,
      suitability: {
        "Liverpool FC": 9.2,
        "Arsenal FC": 8.8,
        "Chelsea FC": 8.5,
        "Manchester United": 8.1
      },
      recommendation: "Would transform any attack, but extremely expensive"
    }
  ]
};

// Injury and Fitness Analysis
export const injuryAnalysis = {
  teamInjuryReports: [
    {
      team: "Liverpool FC",
      totalInjuries: 2,
      keyInjuries: ["Thiago - Hamstring (3 weeks)"],
      fitnessLevel: 95,
      riskAssessment: "Low"
    },
    {
      team: "Arsenal FC",
      totalInjuries: 1,
      keyInjuries: ["Partey - Ankle (2 weeks)"],
      fitnessLevel: 92,
      riskAssessment: "Low"
    },
    {
      team: "Chelsea FC",
      totalInjuries: 3,
      keyInjuries: ["James - Knee (4 weeks)", "Chilwell - Hamstring (2 weeks)"],
      fitnessLevel: 88,
      riskAssessment: "Medium"
    },
    {
      team: "Manchester United",
      totalInjuries: 2,
      keyInjuries: ["Martial - Groin (1 week)"],
      fitnessLevel: 90,
      riskAssessment: "Low"
    }
  ],
  playerFitnessTrends: [
    {
      player: "Mohamed Salah",
      fitnessLevel: 98,
      trend: "Excellent",
      lastInjury: "None in 18 months",
      riskLevel: "Very Low"
    },
    {
      player: "Kevin De Bruyne",
      fitnessLevel: 85,
      trend: "Recovering",
      lastInjury: "Hamstring - 6 weeks ago",
      riskLevel: "Medium"
    }
  ]
};
