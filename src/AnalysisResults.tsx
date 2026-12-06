
type ConfirmedItem = {
  requirement: string;
  evidence: string;
};

type UnclearItem = {
  requirement: string;
  evidence: string;
  why_unclear: string;
};

type MissingItem = {
  item: string;
  why_needed: string;
};

type ClarificationQuestion = {
  question: string;
  priority: string;
};

export type AnalysisResult = {
  project_overview: string;
  confirmed: ConfirmedItem[];
  unclear: UnclearItem[];
  missing: MissingItem[];
  deliverables: string[];
  clarification_questions: ClarificationQuestion[];
};

type Props = {
  analysis: AnalysisResult;
};

function AnalysisResults({ analysis }: Props) {
  return (
    <div className="analysis-results">
      <div className="analysis-heading">
        <span className="workspace-label">AI PROJECT INTELLIGENCE</span>
        <h2>Your Project Analysis</h2>
        <p>Your client request has been organised into actionable information.</p>
      </div>

      <div className="analysis-result-card overview-card">
        <h3>✳ Project Overview</h3>
        <p>{analysis.project_overview}</p>
      </div>

      <div className="analysis-result-card">
        <h3>✓ Confirmed Requirements</h3>
        {analysis.confirmed.length === 0 ? (
          <p>No confirmed requirements identified.</p>
        ) : (
          analysis.confirmed.map((item, index) => (
            <div className="analysis-item" key={index}>
              <strong>{item.requirement}</strong>
              <p>Evidence: "{item.evidence}"</p>
            </div>
          ))
        )}
      </div>

      <div className="analysis-result-card">
        <h3>? Unclear Requirements</h3>
        {analysis.unclear.length === 0 ? (
          <p>No unclear requirements identified.</p>
        ) : (
          analysis.unclear.map((item, index) => (
            <div className="analysis-item" key={index}>
              <strong>{item.requirement}</strong>
              <p>Evidence: "{item.evidence}"</p>
              <p>Why unclear: {item.why_unclear}</p>
            </div>
          ))
        )}
      </div>

      <div className="analysis-result-card">
        <h3>＋ Missing Information</h3>
        {analysis.missing.length === 0 ? (
          <p>No missing information identified.</p>
        ) : (
          analysis.missing.map((item, index) => (
            <div className="analysis-item" key={index}>
              <strong>{item.item}</strong>
              <p>{item.why_needed}</p>
            </div>
          ))
        )}
      </div>

      <div className="analysis-result-card">
        <h3>▤ Expected Deliverables</h3>
        <ul className="analysis-deliverables">
          {analysis.deliverables.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="analysis-result-card">
        <h3>↗ Client Clarification Questions</h3>
        {analysis.clarification_questions.length === 0 ? (
          <p>No clarification questions generated.</p>
        ) : (
          analysis.clarification_questions.map((item, index) => (
            <div className="analysis-item" key={index}>
              <strong>{index + 1}. {item.question}</strong>
              <span className="question-priority">
                {item.priority} Priority
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AnalysisResults;
