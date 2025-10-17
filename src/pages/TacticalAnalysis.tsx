import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { tacticalAnalysis } from "@/lib/mockData";
import { Target, Users, TrendingUp, BarChart3, Zap, Shield } from "lucide-react";

const TacticalAnalysis = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Target className="h-10 w-10 text-primary" />
            Tactical Analysis
          </h1>
          <p className="text-muted-foreground">Advanced tactical insights and formation analysis</p>
        </div>

        {/* Formation Analysis */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            Formation Analysis
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(tacticalAnalysis.formations).map(([formation, data]) => (
              <Card key={formation} className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{formation}</CardTitle>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {data.effectiveness}/10
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-chart-1" />
                    <span className="text-sm text-muted-foreground">
                      {data.popularity}% popularity
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Teams Using:</p>
                    <div className="flex flex-wrap gap-2">
                      {data.teams.map((team) => (
                        <Badge key={team} variant="outline" className="text-xs">
                          {team}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Strengths:</p>
                    <div className="flex flex-wrap gap-1">
                      {data.strengths.map((strength) => (
                        <Badge key={strength} className="bg-chart-1/10 text-chart-1 text-xs">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Weaknesses:</p>
                    <div className="flex flex-wrap gap-1">
                      {data.weaknesses.map((weakness) => (
                        <Badge key={weakness} className="bg-destructive/10 text-destructive text-xs">
                          {weakness}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Pressing Intensity Analysis */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Zap className="h-6 w-6 text-chart-2" />
            Pressing Intensity Analysis
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(tacticalAnalysis.pressingIntensity).map(([intensity, data]) => (
              <Card key={intensity} className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{intensity} Pressing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Success Rate</span>
                      <span className="font-bold">{data.successRate}%</span>
                    </div>
                    <Progress value={data.successRate} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Avg Distance (m)</span>
                      <span className="font-bold">{data.avgDistance}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Effectiveness</span>
                      <span className="font-bold">{data.effectiveness}/10</span>
                    </div>
                    <Progress value={data.effectiveness * 10} className="h-2" />
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Teams:</p>
                    <div className="flex flex-wrap gap-1">
                      {data.teams.map((team) => (
                        <Badge key={team} variant="outline" className="text-xs">
                          {team}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-secondary">
                    <p className="text-sm">
                      <span className="font-medium">Energy Cost:</span> {data.energyCost}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Set Piece Analysis */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-chart-3" />
            Set Piece Analysis
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Corner Kicks */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-chart-1" />
                  Corner Kicks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(tacticalAnalysis.setPieceAnalysis.cornerKicks).map(([team, stats]) => (
                  <div key={team} className="p-4 rounded-lg bg-secondary">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{team}</h4>
                      <Badge variant="secondary">{stats.conversion}%</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-chart-1">{stats.taken}</p>
                        <p className="text-xs text-muted-foreground">Taken</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-chart-2">{stats.goals}</p>
                        <p className="text-xs text-muted-foreground">Goals</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">{stats.conversion}%</p>
                        <p className="text-xs text-muted-foreground">Conversion</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Free Kicks */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-chart-2" />
                  Free Kicks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(tacticalAnalysis.setPieceAnalysis.freeKicks).map(([team, stats]) => (
                  <div key={team} className="p-4 rounded-lg bg-secondary">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{team}</h4>
                      <Badge variant="secondary">{stats.conversion}%</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-chart-1">{stats.taken}</p>
                        <p className="text-xs text-muted-foreground">Taken</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-chart-2">{stats.goals}</p>
                        <p className="text-xs text-muted-foreground">Goals</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">{stats.conversion}%</p>
                        <p className="text-xs text-muted-foreground">Conversion</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tactical Recommendations */}
        <Card className="shadow-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              AI Tactical Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                <h4 className="font-semibold mb-2">For Liverpool FC</h4>
                <p className="text-sm text-muted-foreground">
                  Maintain high pressing intensity but consider rotation to prevent fatigue. 
                  Your 4-3-3 formation is highly effective - focus on wing play and quick transitions.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                <h4 className="font-semibold mb-2">For Arsenal FC</h4>
                <p className="text-sm text-muted-foreground">
                  Your 4-3-3 is working well. Consider improving set piece routines - 
                  current conversion rate is below league average.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                <h4 className="font-semibold mb-2">For Manchester United</h4>
                <p className="text-sm text-muted-foreground">
                  4-2-3-1 formation suits your counter-attacking style. 
                  Focus on improving possession efficiency and midfield creativity.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                <h4 className="font-semibold mb-2">For Chelsea FC</h4>
                <p className="text-sm text-muted-foreground">
                  3-4-3 formation provides good width but consider defensive transitions. 
                  Your set piece threat is strong - maintain this advantage.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TacticalAnalysis;
