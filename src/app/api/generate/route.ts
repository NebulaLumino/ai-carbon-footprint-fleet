import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { fleetSize, vehicleTypes, annualMiles, fuelMix, logisticsVolume, renewableEnergyUse } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const prompt = `You are an expert sustainability and carbon footprint analyst. Generate a comprehensive carbon footprint report and sustainability scorecard based on the following inputs:

**Fleet & Operations Information:**
- Fleet Size & Vehicle Types: ${fleetSize}
- Annual Miles Driven: ${annualMiles}
- Fuel Mix (gasoline, diesel, electric, hybrid %): ${fuelMix}
- Logistics Volume (shipments, tons, deliveries): ${logisticsVolume}
- Renewable Energy Use (% of operations): ${renewableEnergyUse}

Generate a detailed report with:

## 🌍 CO2e Emissions Estimate
Calculate and present:
- Total estimated CO2e emissions (metric tons per year)
- Breakdown by vehicle/fuel type
- Per-vehicle average emissions
- Per-mile emissions factor
- Comparison to industry benchmarks (show how they compare to similar fleets)

## 📊 Sustainability Scorecard (Score out of 100)
Score your fleet on:
- Fleet Efficiency (low emissions per mile) — /25
- Renewable Energy Adoption — /25
- Logistics Optimization — /25
- Carbon Reduction Trajectory — /25
- **Total Sustainability Score**

## 🎯 Reduction Targets
Provide specific, time-bound reduction targets:
- Short-term (1-2 year) targets
- Medium-term (3-5 year) targets
- Long-term (5-10 year) net-zero roadmap
- Key milestones and KPIs

## 📋 ESG Reporting Section
Prepare a section suitable for ESG (Environmental, Social, Governance) reports:
- Scope 1 emissions summary
- Year-over-year emissions trend
- Key environmental metrics table
- Sustainability initiatives summary
- UN Sustainable Development Goals alignment

## 🌱 Offset Recommendations
Recommend:
- High-quality carbon offset programs (reforestation, direct air capture, renewable energy credits)
- How many offset credits needed to reach carbon neutrality
- Estimated cost of offsets
- Internal carbon fee recommendation

## 💡 Operational Recommendations
Provide 6-8 actionable recommendations:
- Fleet electrification opportunities
- Route optimization for emissions reduction
- Driver training for eco-driving
- Modal shift opportunities (rail vs truck)
- Telematics and monitoring recommendations

Format everything clearly with markdown tables, scorecards, and organized sections.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 3500,
    });

    return NextResponse.json({ report: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
