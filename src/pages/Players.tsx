import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { players } from "@/lib/mockData";
import { Target, Activity, Clock, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Players = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Player Profiles</h1>
          <p className="text-muted-foreground">Detailed player statistics and performance analysis</p>
        </div>

        <div className="grid gap-6">
          {players.map((player) => {
            const goalsPerMatch = (player.goals / player.matches).toFixed(2);
            const assistsPerMatch = (player.assists / player.matches).toFixed(2);
            const minutesPerGoal = Math.round(player.minutesPlayed / player.goals);

            return (
              <Card key={player.id} className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{player.name}</CardTitle>
                      <p className="text-muted-foreground">{player.team} • {player.position}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        <Award className="h-5 w-5 text-chart-4" />
                        <span className="text-3xl font-bold text-chart-4">{player.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Overall Rating</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Key Stats */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center p-4 rounded-lg bg-gradient-accent border border-primary/20">
                      <Target className="h-5 w-5 mx-auto mb-2 text-primary" />
                      <p className="text-3xl font-bold text-chart-1">{player.goals}</p>
                      <p className="text-xs text-muted-foreground mt-1">Goals</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-secondary">
                      <Activity className="h-5 w-5 mx-auto mb-2 text-chart-2" />
                      <p className="text-3xl font-bold text-chart-2">{player.assists}</p>
                      <p className="text-xs text-muted-foreground mt-1">Assists</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-secondary">
                      <Clock className="h-5 w-5 mx-auto mb-2 text-chart-3" />
                      <p className="text-3xl font-bold text-chart-3">{player.matches}</p>
                      <p className="text-xs text-muted-foreground mt-1">Matches</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-secondary">
                      <p className="text-2xl font-bold">{player.minutesPlayed}</p>
                      <p className="text-xs text-muted-foreground mt-1">Minutes</p>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Goals per Match</span>
                        <span className="text-sm font-bold text-chart-1">{goalsPerMatch}</span>
                      </div>
                      <Progress value={parseFloat(goalsPerMatch) * 50} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Assists per Match</span>
                        <span className="text-sm font-bold text-chart-2">{assistsPerMatch}</span>
                      </div>
                      <Progress value={parseFloat(assistsPerMatch) * 40} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Overall Rating</span>
                        <span className="text-sm font-bold text-chart-4">{player.rating}/10</span>
                      </div>
                      <Progress value={player.rating * 10} className="h-2" />
                    </div>
                  </div>

                  {/* Additional Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Minutes/Goal</p>
                      <p className="text-xl font-bold">{minutesPerGoal}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Goal Contributions</p>
                      <p className="text-xl font-bold text-primary">{player.goals + player.assists}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Avg Minutes</p>
                      <p className="text-xl font-bold">{Math.round(player.minutesPlayed / player.matches)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Players;
