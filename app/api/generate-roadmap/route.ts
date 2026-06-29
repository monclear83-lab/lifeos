import { NextRequest, NextResponse } from 'next/server';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return NextResponse.json(null, { status: 200, headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  try {
    const { userId, questionnaire, language } = await request.json();

    if (!userId || !questionnaire) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400, headers: corsHeaders }
      );
    }

    const openaiApiKey = process.env.OPENAI_API_KEY;

    if (!openaiApiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500, headers: corsHeaders }
      );
    }

    const prompt = generatePrompt(questionnaire, language);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert life coach and career advisor. Create a comprehensive, personalized life roadmap based on the user's information. Respond in ${language === 'ru' ? 'Russian' : 'English'}. Format your response as JSON with the following structure:
{
  "year1_plan": { "title": "Year 1 Title", "milestones": ["Milestone 1", "Milestone 2", ...], "description": "Description" },
  "year3_plan": { "title": "Year 3 Title", "milestones": [...], "description": "..." },
  "year5_plan": { "title": "Year 5 Title", "milestones": [...], "description": "..." },
  "daily_plan": { "morning_routine": ["Task 1", ...], "work_hours": [...], "evening_routine": [...] },
  "weekly_plan": { "monday": ["Task"], "tuesday": [...], ... },
  "skills_roadmap": [{ "skill": "Skill Name", "level": "Current", "target": "Target", "resources": ["Resource"], "timeline": "X months" }, ...],
  "career_advice": "Detailed career advice...",
  "business_ideas": "Business ideas based on their goals...",
  "financial_advice": "Financial advice based on their situation...",
  "motivation_message": "A personal motivational message..."
}`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenAI API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to generate roadmap' },
        { status: 500, headers: corsHeaders }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: 'Empty response from AI' },
        { status: 500, headers: corsHeaders }
      );
    }

    let roadmap;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        roadmap = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      return NextResponse.json(
        { error: 'Failed to parse AI response' },
        { status: 500, headers: corsHeaders }
      );
    }

    return NextResponse.json({ roadmap }, { status: 200, headers: corsHeaders });
  } catch (error: any) {
    console.error('Generate roadmap error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500, headers: corsHeaders }
    );
  }
}

function generatePrompt(q: any, language: string): string {
  return `
Create a personalized life roadmap for someone with the following profile:

PERSONAL INFORMATION:
- Age: ${q.age}
- Country: ${q.country}
- Education Level: ${q.education_level}
- English Proficiency: ${q.english_level}

FINANCIAL SITUATION:
- Monthly Income: $${q.income}
- Current Savings: $${q.savings}
- Available Study Hours per Week: ${q.study_hours}

GOALS AND DREAMS:
- Dream Career: ${q.dream_career}
- Dream Business: ${q.dream_business}
- Biggest Life Goal: ${q.biggest_goal}

CURRENT SKILLS:
${q.skills?.join(', ') || 'Not specified'}

Please create a comprehensive, actionable roadmap that:
1. Defines realistic 1-year, 3-year, and 5-year milestones
2. Creates daily and weekly action plans
3. Identifies key skills to develop
4. Provides career guidance specific to their dream career
5. Suggests business ideas aligned with their goals
6. Offers financial advice based on their current situation
7. Includes a personalized motivational message

Make the recommendations specific, actionable, and tailored to their ${q.country} context.
${language === 'ru' ? 'Respond entirely in Russian.' : 'Respond entirely in English.'}
`;
}
