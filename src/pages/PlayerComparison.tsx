import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { players } from "@/lib/mockData";
import { Users, TrendingUp, Target, Zap, Shield, Activity, BarChart3 } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";

const PlayerComparison = () => {
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>(["1", "2"]);

  const handlePlayerSelect = (index: number, playerId: string) => {
    const newSelected = [...selectedPlayers];
    newSelected[index] = playerId;
    setSelectedPlayers(newSelected);
  };

  const getPlayerData = (playerId: string) => {
    return players.find(p => p.id.toString() === playerId);
  };

  const getRadarData = (player: any) => {
    return [
      { skill: "Goals", value: (player.goals / 30) * 100 },
      { skill: "Assists", value: (player.assists / 20) * 100 },
      { skill: "Rating", value: player.rating * 10 },
      { skill: "Pass Accuracy", value: player.passAccuracy },
      { skill: "Dribbles", value: (player.dribblesPerGame / 5) * 100 },
      { skill: "Key Passes", value: (player.keyPasses / 5) * 100 },
    ];
  };

  const player1 = getPlayerData(selectedPlayers[0]);
  const player2 = getPlayerData(selectedPlayers[1]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Users className="h-10 w-10 text-primary" />
            Player Comparison
          </h1>
          <p className="text-muted-foreground">Compare player statistics and performance metrics</p>
        </div>

        {/* Player Selection */}
        <Card className="shadow-card border-border/50">
          <CardHeader>
            <CardTitle>Select Players to Compare</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Player 1</label>
                <Select value={selectedPlayers[0]} onValueChange={(value) => handlePlayerSelect(0, value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select player" />
                  </SelectTrigger>
                  <SelectContent>
                    {players.map((player) => (
                      <SelectItem key={player.id} value={player.id.toString()}>
                        {player.name} ({player.team})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Player 2</label>
                <Select value={selectedPlayers[1]} onValueChange={(value) => handlePlayerSelect(1, value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select player" />
                  </SelectTrigger>
                  <SelectContent>
                    {players.map((player) => (
                      <SelectItem key={player.id} value={player.id.toString()}>
                        {player.name} ({player.team})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {player1 && player2 && (
          <>
            {/* Player Headers */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="shadow-card border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{player1.name}</CardTitle>
                      <p className="text-muted-foreground">{player1.team} • {player1.position}</p>
                    </div>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {player1.rating}/10
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-secondary">
                      <p className="text-2xl font-bold text-chart-1">{player1.goals}</p>
                      <p className="text-xs text-muted-foreground">Goals</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-secondary">
                      <p className="text-2xl font-bold text-chart-2">{player1.assists}</p>
                      <p className="text-xs text-muted-foreground">Assists</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{player2.name}</CardTitle>
                      <p className="text-muted-foreground">{player2.team} • {player2.position}</p>
                    </div>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {player2.rating}/10
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-secondary">
                      <p className="text-2xl font-bold text-chart-1">{player2.goals}</p>
                      <p className="text-xs text-muted-foreground">Goals</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-secondary">
                      <p className="text-2xl font-bold text-chart-2">{player2.assists}</p>
                      <p className="text-xs text-muted-foreground">Assists</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Radar Chart Comparison */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Performance Radar Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={getRadarData(player1)}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="skill" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name={player1.name}
                      dataKey="value"
                      stroke="hsl(var(--chart-1))"
                      fill="hsl(var(--chart-1))"
                      fillOpacity={0.3}
                    />
                    <Radar
                      name={player2.name}
                      dataKey="value"
                      stroke="hsl(var(--chart-2))"
                      fill="hsl(var(--chart-2))"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Detailed Statistics Comparison */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Player 1 Stats */}
              <Card className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{player1.name} - Detailed Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Market Value</span>
                      <span className="font-bold">€{player1.marketValue}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Age</span>
                      <span className="font-bold">{player1.age}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Nationality</span>
                      <span className="font-bold">{player1.nationality}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Preferred Foot</span>
                      <span className="font-bold">{player1.preferredFoot}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Height</span>
                      <span className="font-bold">{player1.height}cm</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Weight</span>
                      <span className="font-bold">{player1.weight}kg</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Performance Metrics</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">xG</span>
                          <span className="text-sm font-bold">{player1.xG}</span>
                        </div>
                        <Progress value={(player1.xG / 30) * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">xA</span>
                          <span className="text-sm font-bold">{player1.xA}</span>
                        </div>
                        <Progress value={(player1.xA / 20) * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Pass Accuracy</span>
                          <span className="text-sm font-bold">{player1.passAccuracy}%</span>
                        </div>
                        <Progress value={player1.passAccuracy} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Shots per Game</span>
                          <span className="text-sm font-bold">{player1.shotsPerGame}</span>
                        </div>
                        <Progress value={(player1.shotsPerGame / 5) * 100} className="h-2" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Strengths</h4>
                    <div className="flex flex-wrap gap-1">
                      {player1.strengths.map((strength) => (
                        <Badge key={strength} className="bg-chart-1/10 text-chart-1 text-xs">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Areas for Improvement</h4>
                    <div className="flex flex-wrap gap-1">
                      {player1.weaknesses.map((weakness) => (
                        <Badge key={weakness} className="bg-destructive/10 text-destructive text-xs">
                          {weakness}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Player 2 Stats */}
              <Card className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{player2.name} - Detailed Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Market Value</span>
                      <span className="font-bold">€{player2.marketValue}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Age</span>
                      <span className="font-bold">{player2.age}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Nationality</span>
                      <span className="font-bold">{player2.nationality}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Preferred Foot</span>
                      <span className="font-bold">{player2.preferredFoot}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Height</span>
                      <span className="font-bold">{player2.height}cm</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Weight</span>
                      <span className="font-bold">{player2.weight}kg</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Performance Metrics</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">xG</span>
                          <span className="text-sm font-bold">{player2.xG}</span>
                        </div>
                        <Progress value={(player2.xG / 30) * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">xA</span>
                          <span className="text-sm font-bold">{player2.xA}</span>
                        </div>
                        <Progress value={(player2.xA / 20) * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Pass Accuracy</span>
                          <span className="text-sm font-bold">{player2.passAccuracy}%</span>
                        </div>
                        <Progress value={player2.passAccuracy} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Shots per Game</span>
                          <span className="text-sm font-bold">{player2.shotsPerGame}</span>
                        </div>
                        <Progress value={(player2.shotsPerGame / 5) * 100} className="h-2" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Strengths</h4>
                    <div className="flex flex-wrap gap-1">
                      {player2.strengths.map((strength) => (
                        <Badge key={strength} className="bg-chart-1/10 text-chart-1 text-xs">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Areas for Improvement</h4>
                    <div className="flex flex-wrap gap-1">
                      {player2.weaknesses.map((weakness) => (
                        <Badge key={weakness} className="bg-destructive/10 text-destructive text-xs">
                          {weakness}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Comparison Summary */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  AI Comparison Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                    <h4 className="font-semibold mb-2">Key Differences</h4>
                    <ul className="text-sm space-y-1">
                      <li>• {player1.name} has {player1.goals > player2.goals ? 'more' : 'fewer'} goals ({player1.goals} vs {player2.goals})</li>
                      <li>• {player2.name} has {player2.assists > player1.assists ? 'more' : 'fewer'} assists ({player2.assists} vs {player1.assists})</li>
                      <li>• {player1.passAccuracy > player2.passAccuracy ? player1.name : player2.name} has better pass accuracy</li>
                      <li>• {player1.age < player2.age ? player1.name : player2.name} is younger with more potential</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                    <h4 className="font-semibold mb-2">Recommendation</h4>
                    <p className="text-sm">
                      {player1.rating > player2.rating 
                        ? `${player1.name} shows superior overall performance with a ${player1.rating}/10 rating compared to ${player2.name}'s ${player2.rating}/10. However, ${player2.name} offers better value for money in the transfer market.`
                        : `${player2.name} demonstrates better overall performance with a ${player2.rating}/10 rating compared to ${player1.name}'s ${player1.rating}/10. Both players have distinct strengths that make them valuable assets.`
                      }
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
};

export default PlayerComparison;
