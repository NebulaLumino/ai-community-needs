'use client';

import { useState } from 'react';

const ACCENT = 'hsl(210, 70%, 55%)';
const SYSTEM_PROMPT = `You are an expert community development consultant and needs assessment specialist with 20+ years of experience in participatory community planning. Generate a comprehensive community needs assessment based on the user's input.

Include ALL of the following in clean markdown:

# COMMUNITY NEEDS ASSESSMENT

## Executive Summary
Overview of the assessment approach, community, and key findings/priorities.

## Community Profile
- Geographic description and boundaries
- Demographic overview (population, age, race/ethnicity, income)
- Key socioeconomic indicators
- Existing community assets and resources

## Needs Assessment Methodology
- Data collection methods used
- Stakeholder groups consulted
- Data sources (secondary data, surveys, focus groups, interviews)
- Limitations and scope

## Stakeholder Input Summary
Key themes from:
- Community members
- Service providers
- Local government
- Business community
- Faith-based organizations

## Priority Needs Framework
A ranked framework of community needs organized by domain:
- Housing
- Economic Opportunity
- Health & Wellness
- Education & Youth Development
- Public Safety
- Environment
- Social Services
- Civic Engagement

## Data Sources & Indicators
Secondary data sources to cite and key indicators for each need domain.

## Gap Analysis
Analysis of services currently available vs. what is needed in the community.

## Community Asset Map
Existing community strengths and assets that can be built upon.

## Recommendations for Prioritization
Process for prioritizing needs, including a suggested prioritization matrix.

## Next Steps & Action Planning
Suggested immediate actions based on the needs assessment findings.

Be thorough, data-informed, and community-centered.`;

export default function CommunityNeedsPage() {
  const [orgName, setOrgName] = useState('');
  const [community, setCommunity] = useState('');
  const [serviceArea, setServiceArea] = useState('');
  const [existingServices, setExistingServices] = useState('');
  const [population, setPopulation] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Organization: ${orgName}\nTarget Community: ${community}\nService Area: ${serviceArea}\nPopulation Size: ${population}\nExisting Services/Programs: ${existingServices}\n\nGenerate a comprehensive community needs assessment.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>🏘️</div>
          <div>
            <h1 className="font-bold text-lg">Community Needs Assessment Generator</h1>
            <p className="text-xs text-gray-400">Comprehensive Assessment with Stakeholder Input & Priority Framework</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Conduct a Community Needs Assessment</h2>
          <p className="text-gray-400">Describe your target community and service area — get a comprehensive needs assessment with data sources, stakeholder input methods, and priority framework.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Organization Name</label>
              <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. Eastside Community Development Corp"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Target Community</label>
              <input type="text" value={community} onChange={(e) => setCommunity(e.target.value)} placeholder="e.g. East Austin, Texas"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Service Area / Geographic Boundaries</label>
              <input type="text" value={serviceArea} onChange={(e) => setServiceArea(e.target.value)} placeholder="e.g. ZIP codes 78702, 78703, 78704..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Population Size</label>
              <input type="text" value={population} onChange={(e) => setPopulation(e.target.value)} placeholder="e.g. ~45,000 residents"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Existing Services & Community Context</label>
            <textarea value={existingServices} onChange={(e) => setExistingServices(e.target.value)} placeholder="Describe your organization and any existing services, programs, or community context relevant to the assessment..."
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating Needs Assessment...' : 'Generate Needs Assessment'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated Needs Assessment</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
