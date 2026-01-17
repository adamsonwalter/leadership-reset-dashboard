import React, { useState } from 'react';
import { Calendar, Mail, Target, Brain, CheckCircle, AlertCircle, TrendingUp, Clock, Zap } from 'lucide-react';

const LeadershipReset30 = () => {
  const [stage, setStage] = useState('intro'); // intro, diagnostic, plan, tracking
  const [diagnosticData, setDiagnosticData] = useState({
    overwhelmSource: '',
    chronotype: '',
    calendarControl: '',
    failedSystems: [],
    successPicture: '',
    existingStrengths: ''
  });
  const [currentDay, setCurrentDay] = useState(1);
  const [metrics, setMetrics] = useState({
    emailProcessingTime: null,
    habitAdherence: null,
    deepWorkHours: null
  });

  const questions = [
    {
      id: 'overwhelmSource',
      question: "What's the single biggest thing making you feel out of control right now?",
      type: 'select',
      options: ['Email/Messages', 'Meetings', 'Unclear Priorities', 'Everything'],
      insight: 'This identifies your primary constraint'
    },
    {
      id: 'chronotype',
      question: "When do you do your best thinking?",
      type: 'select',
      options: ['Morning', 'Afternoon', 'Evening'],
      insight: 'We\'ll align your habits to your natural energy patterns'
    },
    {
      id: 'calendarControl',
      question: "How much of your calendar do you actually control?",
      type: 'select',
      options: ['Less than 30%', '30-60%', 'More than 60%'],
      insight: 'This determines if we defend or design your time'
    },
    {
      id: 'failedSystems',
      question: "What productivity systems have you tried before that didn't stick?",
      type: 'multiselect',
      options: ['GTD', 'Time Blocking', 'Pomodoro', 'Todo Apps', 'Bullet Journal', 'Other'],
      insight: 'Understanding past failures prevents repeating them'
    },
    {
      id: 'successPicture',
      question: "If this worked perfectly, what would be different in 30 days?",
      type: 'text',
      insight: 'Your motivation anchor and success metric'
    },
    {
      id: 'existingStrengths',
      question: "What's one work habit that actually does work for you?",
      type: 'text',
      insight: 'We build on what already works'
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const getPhaseRecommendation = () => {
    const source = diagnosticData.overwhelmSource;
    if (source === 'Email/Messages') return { phase: 1, name: 'Email Mastery', focus: 'Kill the Pressure' };
    if (source === 'Everything' || !source) return { phase: 1, name: 'Email Mastery', focus: 'Start with Concrete Wins' };
    if (diagnosticData.failedSystems.length >= 2) return { phase: 2, name: 'Habit Alignment', focus: 'Match Brain Wiring' };
    if (source === 'Unclear Priorities') return { phase: 3, name: 'Priority Protection', focus: 'Protect What Counts' };
    return { phase: 1, name: 'Email Mastery', focus: 'Kill the Pressure' };
  };

  const renderIntro = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="text-center space-y-4">
        <div className="inline-block p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
          <Brain className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Leadership Reset 30
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Break the stress-productivity death spiral. 30 days to sustainable high performance.
        </p>
      </div>

      <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
        <h3 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          The Death Spiral
        </h3>
        <div className="text-red-800 space-y-2">
          <p>Overwhelm → Reactive Mode → Backlog Growth → More Overwhelm</p>
          <p className="text-sm">↑ Panic-driven "productivity" ↓</p>
          <p className="font-medium mt-4">Sound familiar? You're in the right place.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: Mail, title: 'Phase 1: Email Mastery', desc: 'Days 1-10', goal: 'External chaos → trusted system', metric: '<30 min daily processing' },
          { icon: Zap, title: 'Phase 2: Habit Alignment', desc: 'Days 11-20', goal: 'Methods match your brain', metric: '>70% adherence without willpower' },
          { icon: Target, title: 'Phase 3: Priority Protection', desc: 'Days 21-30', goal: 'Protected deep work time', metric: '≥8 hours/week high-leverage work' }
        ].map((phase, i) => (
          <div key={i} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-all">
            <phase.icon className="w-10 h-10 text-purple-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">{phase.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{phase.desc}</p>
            <p className="text-sm mb-2">{phase.goal}</p>
            <div className="text-xs text-purple-600 font-medium bg-purple-50 px-3 py-1 rounded-full inline-block">
              {phase.metric}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-8">
        <button
          onClick={() => setStage('diagnostic')}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
        >
          Start Your Diagnostic Assessment
        </button>
        <p className="text-sm text-gray-500 mt-4">7 questions · 5 minutes · Personalized plan</p>
      </div>
    </div>
  );

  const renderDiagnostic = () => {
    const q = questions[currentQuestion];
    
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="text-sm font-medium text-purple-600">{Math.round((currentQuestion / questions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${(currentQuestion / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-2">{q.question}</h2>
          <p className="text-sm text-gray-600 mb-6 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            {q.insight}
          </p>

          <div className="space-y-3">
            {q.type === 'select' && q.options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  setDiagnosticData({ ...diagnosticData, [q.id]: option });
                  if (currentQuestion < questions.length - 1) {
                    setCurrentQuestion(currentQuestion + 1);
                  } else {
                    setStage('plan');
                  }
                }}
                className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-all"
              >
                {option}
              </button>
            ))}

            {q.type === 'multiselect' && (
              <>
                {q.options.map((option) => (
                  <label key={option} className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={diagnosticData[q.id]?.includes(option)}
                      onChange={(e) => {
                        const current = diagnosticData[q.id] || [];
                        setDiagnosticData({
                          ...diagnosticData,
                          [q.id]: e.target.checked 
                            ? [...current, option]
                            : current.filter(item => item !== option)
                        });
                      }}
                      className="mr-3 w-5 h-5"
                    />
                    <span>{option}</span>
                  </label>
                ))}
                <button
                  onClick={() => {
                    if (currentQuestion < questions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1);
                    } else {
                      setStage('plan');
                    }
                  }}
                  className="w-full mt-4 bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-all"
                >
                  Continue
                </button>
              </>
            )}

            {q.type === 'text' && (
              <>
                <textarea
                  value={diagnosticData[q.id] || ''}
                  onChange={(e) => setDiagnosticData({ ...diagnosticData, [q.id]: e.target.value })}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-purple-400 focus:outline-none"
                  rows="4"
                  placeholder="Your answer..."
                />
                <button
                  onClick={() => {
                    if (currentQuestion < questions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1);
                    } else {
                      setStage('plan');
                    }
                  }}
                  disabled={!diagnosticData[q.id]}
                  className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </>
            )}
          </div>
        </div>

        {currentQuestion > 0 && (
          <button
            onClick={() => setCurrentQuestion(currentQuestion - 1)}
            className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
          >
            ← Back
          </button>
        )}
      </div>
    );
  };

  const renderPlan = () => {
    const recommendation = getPhaseRecommendation();
    const calendarControlLevel = diagnosticData.calendarControl === 'Less than 30%' ? 'low' : 
                                 diagnosticData.calendarControl === 'More than 60%' ? 'high' : 'medium';

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <div className="inline-block p-3 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Your Personalized Reset Plan</h1>
          <p className="text-gray-600">Based on your diagnostic assessment</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-purple-200">
          <h2 className="text-2xl font-bold mb-4">Current State Summary</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Primary Bottleneck</h3>
              <p className="text-lg">{diagnosticData.overwhelmSource}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Best Thinking Time</h3>
              <p className="text-lg">{diagnosticData.chronotype}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Calendar Control</h3>
              <p className="text-lg capitalize">{calendarControlLevel}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Systems Tried</h3>
              <p className="text-lg">{diagnosticData.failedSystems.join(', ') || 'None specified'}</p>
            </div>
          </div>
          
          {diagnosticData.successPicture && (
            <div className="mt-6 p-4 bg-white rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-2">Your Success Vision</h3>
              <p className="italic text-gray-800">"{diagnosticData.successPicture}"</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-purple-400">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold">Your 30-Day Roadmap</h2>
          </div>

          <div className="space-y-6">
            {[
              { 
                weeks: 'Week 1-2', 
                phase: 'Email Mastery',
                icon: Mail,
                goal: 'Inbox zero + trusted action system',
                metric: '<30 min daily email processing',
                actions: ['Archive existing backlog', 'Set up 4D framework (Delete/Do/Defer/Delegate)', 'Establish processing windows', 'Build 5-folder system'],
                highlight: recommendation.phase === 1
              },
              { 
                weeks: 'Week 2-3', 
                phase: 'Habit Alignment',
                icon: Zap,
                goal: `Sustainable routines matched to ${diagnosticData.chronotype.toLowerCase()} energy`,
                metric: '>70% habit adherence without willpower',
                actions: ['Energy audit your current day', 'Design keystone routine', 'Implement environment triggers', 'Track adherence without judgment'],
                highlight: recommendation.phase === 2
              },
              { 
                weeks: 'Week 3-4', 
                phase: 'Priority Protection',
                icon: Target,
                goal: 'Weekly protected time for high-leverage work',
                metric: '≥8 hours/week deep work delivered',
                actions: ['Identify your 20% activities', `${calendarControlLevel === 'low' ? 'Defend' : 'Design'} deep work blocks`, 'Set up interruption shields', 'Weekly priority reviews'],
                highlight: recommendation.phase === 3
              }
            ].map((phase, i) => (
              <div 
                key={i} 
                className={`p-6 rounded-lg border-2 ${phase.highlight ? 'bg-purple-50 border-purple-400' : 'bg-gray-50 border-gray-200'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <phase.icon className={`w-6 h-6 ${phase.highlight ? 'text-purple-600' : 'text-gray-600'}`} />
                    <div>
                      <h3 className="font-bold text-lg">{phase.weeks}: {phase.phase}</h3>
                      <p className="text-sm text-gray-600">{phase.goal}</p>
                    </div>
                  </div>
                  {phase.highlight && (
                    <span className="px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full">
                      START HERE
                    </span>
                  )}
                </div>
                
                <div className="mb-4">
                  <span className="text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                    Success Metric: {phase.metric}
                  </span>
                </div>

                <div className="space-y-2">
                  {phase.actions.map((action, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
          <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Your First Action (Do Today)
          </h3>
          <p className="text-yellow-800 text-lg">
            {recommendation.phase === 1 && "Create a folder called 'ARCHIVE_PRE_RESET' and move ALL current inbox items there. Fresh start begins now."}
            {recommendation.phase === 2 && `Block 30 minutes in your calendar tomorrow ${diagnosticData.chronotype.toLowerCase()} to audit your energy patterns throughout a typical day.`}
            {recommendation.phase === 3 && "List your top 3 high-leverage activities. What 20% of your work creates 80% of your value?"}
          </p>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => setStage('tracking')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
          >
            Start Day 1 Tracking
          </button>
        </div>
      </div>
    );
  };

  const renderTracking = () => {
    const currentPhase = currentDay <= 10 ? 1 : currentDay <= 20 ? 2 : 3;
    const phaseName = currentPhase === 1 ? 'Email Mastery' : currentPhase === 2 ? 'Habit Alignment' : 'Priority Protection';

    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Day {currentDay} of 30</h1>
              <p className="text-gray-600">Phase {currentPhase}: {phaseName}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-purple-600">{Math.round((currentDay / 30) * 100)}%</div>
              <div className="text-sm text-gray-600">Complete</div>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
            <div 
              className="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 h-4 rounded-full transition-all"
              style={{ width: `${(currentDay / 30) * 100}%` }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { phase: 1, name: 'Email', days: '1-10', color: currentPhase === 1 ? 'purple' : currentPhase > 1 ? 'green' : 'gray' },
              { phase: 2, name: 'Habits', days: '11-20', color: currentPhase === 2 ? 'purple' : currentPhase > 2 ? 'green' : 'gray' },
              { phase: 3, name: 'Priorities', days: '21-30', color: currentPhase === 3 ? 'purple' : 'gray' }
            ].map((phase) => (
              <div key={phase.phase} className={`p-4 rounded-lg border-2 ${
                phase.color === 'purple' ? 'bg-purple-50 border-purple-400' :
                phase.color === 'green' ? 'bg-green-50 border-green-400' :
                'bg-gray-50 border-gray-200'
              }`}>
                <div className="font-semibold mb-1">{phase.name}</div>
                <div className="text-sm text-gray-600">Days {phase.days}</div>
                {phase.color === 'green' && (
                  <CheckCircle className="w-5 h-5 text-green-600 mt-2" />
                )}
              </div>
            ))}
          </div>

          {currentPhase === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Today's Email Mastery Metrics</h2>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Inbox count at start
                  </label>
                  <input 
                    type="number" 
                    className="w-full p-2 border-2 border-gray-200 rounded focus:border-purple-400 focus:outline-none"
                    placeholder="e.g., 47"
                  />
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Processing time (minutes)
                  </label>
                  <input 
                    type="number" 
                    className="w-full p-2 border-2 border-gray-200 rounded focus:border-purple-400 focus:outline-none"
                    placeholder="Target: <30"
                  />
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Inbox count at end
                  </label>
                  <input 
                    type="number" 
                    className="w-full p-2 border-2 border-gray-200 rounded focus:border-purple-400 focus:outline-none"
                    placeholder="Target: 0"
                  />
                </div>
              </div>

              <div className="p-6 bg-purple-50 border-2 border-purple-200 rounded-lg">
                <h3 className="font-bold mb-3">Today's Focus: The 4D Framework</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold min-w-[80px]">Delete:</span>
                    <span>No action, no reference value → Archive or delete</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold min-w-[80px]">Do:</span>
                    <span>&lt;2 minutes to complete → Do it NOW</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold min-w-[80px]">Defer:</span>
                    <span>Requires &gt;2 min or specific time → Task system</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold min-w-[80px]">Delegate:</span>
                    <span>Someone else should do this → Forward + track</span>
                  </div>
                </div>
                <p className="mt-4 font-medium text-purple-900">The Rule: Touch each email exactly once. Decide. Move.</p>
              </div>
            </div>
          )}

          {currentPhase === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Today's Habit Alignment Tracking</h2>
              
              <div className="p-4 bg-purple-50 rounded-lg">
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Habit adherence rate (%)
                </label>
                <input 
                  type="number" 
                  className="w-full p-2 border-2 border-gray-200 rounded focus:border-purple-400 focus:outline-none"
                  placeholder="Target: >70%"
                  max="100"
                />
              </div>

              <div className="p-6 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                <h3 className="font-bold mb-3">Energy Alignment Checkpoint</h3>
                <p className="text-sm mb-3">Your best thinking time: <span className="font-semibold">{diagnosticData.chronotype}</span></p>
                <p className="text-sm">Are you protecting this window for your most important work?</p>
              </div>
            </div>
          )}

          {currentPhase === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Today's Priority Protection Metrics</h2>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Deep work hours this week
                </label>
                <input 
                  type="number" 
                  className="w-full p-2 border-2 border-gray-200 rounded focus:border-green-400 focus:outline-none"
                  placeholder="Target: ≥8 hours"
                  step="0.5"
                />
              </div>

              <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <h3 className="font-bold mb-3">The 20% Question</h3>
                <p className="text-sm">What 20% of your activities create 80% of your value? Are you protecting time for these?</p>
              </div>
            </div>
          )}

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => currentDay > 1 && setCurrentDay(currentDay - 1)}
              disabled={currentDay === 1}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous Day
            </button>
            <button
              onClick={() => currentDay < 30 && setCurrentDay(currentDay + 1)}
              disabled={currentDay === 30}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Complete Day {currentDay} →
            </button>
          </div>
        </div>

        <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
          <h3 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Fell Off Track?
          </h3>
          <p className="text-red-800 mb-3">
            Life happens. The system has failure recovery built in.
          </p>
          <button className="text-red-900 font-medium hover:underline">
            → Access Recovery Protocol
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
      
      {stage === 'intro' && renderIntro()}
      {stage === 'diagnostic' && renderDiagnostic()}
      {stage === 'plan' && renderPlan()}
      {stage === 'tracking' && renderTracking()}
    </div>
  );
};

export default LeadershipReset30;
