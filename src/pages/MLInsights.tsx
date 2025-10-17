import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mlInsights, advancedMetrics } from "@/lib/mockData";
import { Brain, TrendingUp, TrendingDown, Target, BarChart3, Zap, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const MLInsights = () => {
  const xGData = advancedMetrics.xGData;
  const xGAData = advancedMetrics.xGAData;

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  const pieData = mlInsights.teamPerformancePredictions.map((prediction, index) => ({
    name: prediction.team,
    value: prediction.confidence,
    color: COLORS[index % COLORS.length]
  }));

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Brain className="h-10 w-10 text-primary" />
            Machine Learning Insights
          </h1>
          <p className="text-muted-foreground">AI-powered predictions and advanced analytics</p>
        </div>

        {/* Team Performance Predictions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Team Performance Predictions
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Predictions List */}
            <div className="space-y-4">
              {mlInsights.teamPerformancePredictions.map((prediction, index) => (
                <Card key={prediction.team} className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{prediction.team}</CardTitle>
                      <Badge 
                        variant={prediction.confidence > 75 ? "default" : prediction.confidence > 60 ? "secondary" : "destructive"}
                        className="text-lg px-3 py-1"
                      >
                        {prediction.confidence}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-semibold text-primary mb-2">{prediction.prediction}</p>
                      <Progress value={prediction.confidence} className="h-2" />
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Key Factors:</p>
                      <div className="flex flex-wrap gap-1">
                        {prediction.keyFactors.map((factor) => (
                          <Badge key={factor} className="bg-chart-1/10 text-chart-1 text-xs">
                            {factor}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Next 5 Matches:</p>
                      <div className="flex gap-2">
                        {prediction.next5Matches.map((result, idx) => (
                          <div
                            key={idx}
                            className={`h-8 w-8 rounded-md flex items-center justify-center font-bold text-xs ${
                              result === "W"
                                ? "bg-chart-1 text-primary-foreground"
                                : result === "D"
                                ? "bg-chart-4 text-primary-foreground"
                                : "bg-destructive text-destructive-foreground"
                            }`}
                          >
                            {result}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Risk Factors:</p>
                      <div className="flex flex-wrap gap-1">
                        {prediction.riskFactors.map((risk) => (
                          <Badge key={risk} className="bg-destructive/10 text-destructive text-xs">
                            {risk}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Confidence Chart */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-chart-2" />
                  Prediction Confidence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* xG Analysis */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-chart-1" />
            Expected Goals (xG) Analysis
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* xG For */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-chart-1" />
                  Expected Goals For
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={xGData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="team" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                      }}
                    />
                    <Bar dataKey="xG" fill="hsl(var(--chart-1))" name="Expected Goals" />
                    <Bar dataKey="actualGoals" fill="hsl(var(--chart-2))" name="Actual Goals" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* xGA */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Expected Goals Against
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={xGAData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="team" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                      }}
                    />
                    <Bar dataKey="xGA" fill="hsl(var(--destructive))" name="Expected Goals Against" />
                    <Bar dataKey="actualConceded" fill="hsl(var(--chart-3))" name="Actual Conceded" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Player Value Predictions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Zap className="h-6 w-6 text-chart-4" />
            Player Value Predictions
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {mlInsights.playerValuePredictions.map((player) => (
              <Card key={player.player} className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{player.player}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current Value</span>
                    <span className="font-bold">€{player.currentValue}M</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Predicted Value</span>
                    <span className="font-bold">€{player.predictedValue}M</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Trend</span>
                    <Badge 
                      variant={player.trend === "Rising" ? "default" : "destructive"}
                      className="flex items-center gap-1"
                    >
                      {player.trend === "Rising" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {player.trend}
                    </Badge>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Key Factors:</p>
                    <div className="space-y-1">
                      {player.factors.map((factor) => (
                        <p key={factor} className="text-xs text-muted-foreground">• {factor}</p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Match Predictions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Upcoming Match Predictions
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {mlInsights.matchPredictions.map((match, index) => (
              <Card key={index} className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {match.homeTeam} vs {match.awayTeam}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary mb-2">Predicted Score: {match.predictedScore}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Home Win</span>
                      <span className="font-bold">{match.homeWinProbability}%</span>
                    </div>
                    <Progress value={match.homeWinProbability} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Draw</span>
                      <span className="font-bold">{match.drawProbability}%</span>
                    </div>
                    <Progress value={match.drawProbability} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Away Win</span>
                      <span className="font-bold">{match.awayWinProbability}%</span>
                    </div>
                    <Progress value={match.awayWinProbability} className="h-2" />
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Key Insights:</p>
                    <div className="space-y-1">
                      {match.keyInsights.map((insight) => (
                        <p key={insight} className="text-xs text-muted-foreground">• {insight}</p>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-gradient-accent border border-primary/20">
                    <p className="text-sm">
                      <span className="font-medium">Betting Recommendation:</span> {match.bettingRecommendation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MLInsights;
