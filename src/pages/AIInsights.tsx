import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Send, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const AIInsights = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your AI football analytics assistant. Ask me anything about team performance, player statistics, match predictions, or tactical analysis. I can provide insights based on the data in the system.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const suggestedQuestions = [
    "Which team has the best attacking performance?",
    "Compare the top 3 scorers in the league",
    "What are the key factors for Manchester United's recent form?",
    "Predict the outcome of the upcoming Chelsea vs Arsenal match",
    "Analyze Liverpool's tactical approach and pressing intensity",
    "Which players should I scout for my team?",
    "What are the injury risks for top players?",
    "Compare Mohamed Salah vs Marcus Rashford performance",
    "What formation works best for Arsenal?",
    "Analyze the xG performance of all teams",
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response (in production, this would call an LLM API)
    setTimeout(() => {
      const aiResponse: Message = {
        role: "assistant",
        content: generateMockResponse(input),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const generateMockResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("attacking") || lowerQuery.includes("goals")) {
      return "Based on current statistics, Liverpool FC leads in attacking performance with 65 goals scored and a 23.2% conversion rate. Mohamed Salah has been instrumental with 28 goals and 12 assists. Their attacking third penetration rate is 68%, significantly higher than the league average of 52%.\n\nKey attacking metrics:\n- xG: 62.3 (overperforming by 2.7)\n- Shots per game: 16.8\n- Big chances created: 42\n- Set piece goals: 12\n\nLiverpool's high pressing intensity (78% success rate) creates numerous attacking opportunities, making them the most dangerous team in the final third.";
    }
    
    if (lowerQuery.includes("compare") || lowerQuery.includes("scorer")) {
      return "Top 3 Scorers Analysis:\n\n1. Mohamed Salah (Liverpool) - 28 goals, 9.2 rating\n   - xG: 24.3 (overperforming by 3.7)\n   - Shots per game: 4.1\n   - Pass accuracy: 82.1%\n   - Market value: €120M\n   \n2. Marcus Rashford (Man Utd) - 22 goals, 8.5 rating\n   - xG: 18.7 (overperforming by 3.3)\n   - Shots per game: 3.2\n   - Pass accuracy: 78.4%\n   - Market value: €85M\n   \n3. Bukayo Saka (Arsenal) - 15 goals, 8.6 rating\n   - xG: 12.8 (overperforming by 2.2)\n   - Shots per game: 2.9\n   - Pass accuracy: 85.7%\n   - Market value: €110M\n\nSalah leads in pure goal-scoring efficiency, while Saka offers the best value for money with his versatility and young age.";
    }
    
    if (lowerQuery.includes("manchester united") || lowerQuery.includes("form")) {
      return "Manchester United's Recent Form Analysis:\n\nKey Strengths:\n- Solid defensive record (28 goals conceded, xGA: 32.1)\n- Strong home performance (12W-2D-1L)\n- Effective counter-attacking play\n- Overperforming xG by 6.8 goals\n\nAreas for Improvement:\n- Possession efficiency (48.2% avg)\n- Away form inconsistency (6W-4D-3L)\n- Creativity in midfield\n- Set piece conversion (4.2% - below average)\n\nRecent form (W-W-D-W-L) shows resilience but occasional lapses. Their 4-2-3-1 formation suits their counter-attacking style, but they need to improve possession-based play.";
    }
    
    if (lowerQuery.includes("predict") || lowerQuery.includes("chelsea") || lowerQuery.includes("arsenal")) {
      return "Match Prediction: Chelsea vs Arsenal\n\nBased on ML analysis and recent statistics:\n\nChelsea:\n- Recent form: D-W-W-D-W (strong defensive setup)\n- 55.1% avg possession, 85.6% pass accuracy\n- 3-4-3 formation with strong wing-backs\n- xG: 51.7, actual: 48 (underperforming)\n\nArsenal:\n- Recent form: W-L-W-W-W (attacking momentum)\n- 56.8% avg possession, 86.2% pass accuracy\n- 4-3-3 formation with high pressing\n- xG: 54.9, actual: 58 (overperforming)\n\nPrediction: Arsenal win 2-1 (40% probability)\n- Both teams strong defensively but Arsenal more clinical\n- Expect 25+ total shots, high tempo match\n- Set pieces could be decisive\n\nBetting recommendation: Over 2.5 goals, Arsenal to win";
    }
    
    if (lowerQuery.includes("liverpool") && lowerQuery.includes("tactical")) {
      return "Liverpool's Tactical Analysis:\n\nFormation: 4-3-3\nPressing Intensity: Very High (78% success rate)\nDefensive Line: High (45.2m average distance)\n\nKey Tactical Strengths:\n- High pressing creates turnovers in dangerous areas\n- Wide attacking play with full-backs providing width\n- Quick transitions from defense to attack\n- Set piece threat (5.6% corner conversion)\n\nTactical Weaknesses:\n- Vulnerable to counter-attacks due to high line\n- Central midfield can be overrun\n- Energy expenditure high (fatigue risk)\n\nRecommendation: Maintain current approach but consider rotation to prevent burnout. The system is highly effective but demanding on players.";
    }
    
    if (lowerQuery.includes("scout") || lowerQuery.includes("players")) {
      return "Scouting Recommendations:\n\nTop Emerging Talents:\n1. Jude Bellingham (€180M) - Age 20, Potential 95/100\n   - Strengths: Passing, Vision, Leadership\n   - Perfect for any top team\n\n2. Eduardo Camavinga (€90M) - Age 21, Potential 92/100\n   - Strengths: Versatility, Ball control, Work rate\n   - Excellent long-term investment\n\nInjury Risk Assessment:\n- Mohamed Salah: Very Low risk (98% fitness)\n- Kevin De Bruyne: Medium risk (recovering from hamstring)\n- Marcus Rashford: Low risk (minor recent strain)\n\nTransfer Targets:\n- Erling Haaland: Would suit Liverpool (9.2/10) or Arsenal (8.8/10)\n- Consider young players with high potential ratings";
    }
    
    if (lowerQuery.includes("injury") || lowerQuery.includes("risk")) {
      return "Injury Risk Analysis:\n\nTeam Fitness Levels:\n- Liverpool: 95% (Low risk, 2 injuries)\n- Arsenal: 92% (Low risk, 1 injury)\n- Manchester United: 90% (Low risk, 2 injuries)\n- Chelsea: 88% (Medium risk, 3 injuries)\n\nKey Player Risks:\n- Kevin De Bruyne: Medium risk (hamstring history)\n- Chelsea full-backs: High risk (James & Chilwell injured)\n- Mohamed Salah: Very low risk (18 months injury-free)\n\nRecommendations:\n- Monitor Chelsea's defensive options\n- Consider rotation for high-intensity players\n- Focus on players with consistent fitness records";
    }
    
    if (lowerQuery.includes("formation") || lowerQuery.includes("arsenal")) {
      return "Formation Analysis for Arsenal:\n\nCurrent: 4-3-3 (56.8% possession, 86.2% pass accuracy)\n\nWhy 4-3-3 works for Arsenal:\n- Suits their high pressing style (72% success rate)\n- Provides width for Saka and Martinelli\n- Allows midfield control with Partey/Odegaard\n- Enables quick transitions\n\nAlternative formations to consider:\n- 4-2-3-1: Better defensive solidity\n- 3-4-3: More attacking width\n\nRecommendation: Stick with 4-3-3 but improve set piece routines (current 4.2% conversion is below average). The formation suits their young, energetic squad perfectly.";
    }
    
    if (lowerQuery.includes("xg") || lowerQuery.includes("expected")) {
      return "xG Performance Analysis:\n\nTeam xG vs Actual Goals:\n1. Liverpool: 62.3 xG → 65 goals (+2.7 overperformance)\n2. Arsenal: 54.9 xG → 58 goals (+3.1 overperformance)\n3. Manchester United: 45.2 xG → 52 goals (+6.8 overperformance)\n4. Chelsea: 51.7 xG → 48 goals (-3.7 underperformance)\n\nKey Insights:\n- Manchester United most clinical (best conversion rate)\n- Chelsea struggling with finishing (need striker upgrade)\n- Liverpool and Arsenal performing as expected\n- Arsenal's overperformance suggests good coaching\n\nRecommendation: Chelsea should focus on finishing training, while United's efficiency may not be sustainable long-term.";
    }
    
    return "That's an interesting question! Based on the available data, I can provide detailed analysis on:\n\n• Team performance and tactical analysis\n• Player statistics and comparisons\n• Match predictions and betting insights\n• Scouting recommendations\n• Injury risk assessments\n• Formation effectiveness\n• xG and advanced metrics\n\nCould you please be more specific about which aspect you'd like me to analyze? For example, ask about specific teams, players, formations, or upcoming matches.";
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Brain className="h-10 w-10 text-primary" />
            AI Insights
          </h1>
          <p className="text-muted-foreground">Get intelligent analysis and predictions powered by AI</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chat Interface */}
          <Card className="lg:col-span-2 shadow-card border-border/50">
            <CardHeader className="border-b border-border">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {/* Messages */}
              <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-secondary rounded-lg p-4">
                      <div className="flex gap-2">
                        <div className="h-2 w-2 bg-primary rounded-full animate-pulse"></div>
                        <div className="h-2 w-2 bg-primary rounded-full animate-pulse delay-75"></div>
                        <div className="h-2 w-2 bg-primary rounded-full animate-pulse delay-150"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-6 border-t border-border">
                <div className="flex gap-2">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Ask about teams, players, matches, or predictions..."
                    className="min-h-[60px] resize-none"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="h-[60px] shadow-glow"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Suggested Questions */}
          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Suggested Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestedQuestion(question)}
                  className="w-full text-left p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm"
                >
                  {question}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* AI Capabilities */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
            <CardContent className="pt-6">
              <div className="rounded-lg bg-chart-1/10 p-3 w-fit mb-4">
                <Brain className="h-6 w-6 text-chart-1" />
              </div>
              <h3 className="font-bold mb-2">Performance Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Deep insights into team and player performance metrics, trends, and patterns
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
            <CardContent className="pt-6">
              <div className="rounded-lg bg-chart-2/10 p-3 w-fit mb-4">
                <Sparkles className="h-6 w-6 text-chart-2" />
              </div>
              <h3 className="font-bold mb-2">Match Predictions</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered predictions based on historical data, form, and statistical models
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
            <CardContent className="pt-6">
              <div className="rounded-lg bg-chart-3/10 p-3 w-fit mb-4">
                <Badge className="bg-chart-3 text-primary-foreground">ML</Badge>
              </div>
              <h3 className="font-bold mb-2">Tactical Insights</h3>
              <p className="text-sm text-muted-foreground">
                Machine learning analysis of tactics, formations, and strategic recommendations
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
