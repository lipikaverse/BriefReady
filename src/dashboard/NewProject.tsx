
import { useState, type FormEvent } from "react";
import "./Dashboard.css";
import "./NewProject.css";
import AnalysisResults, { type AnalysisResult } from "../AnalysisResults";
import { createProjectAnalysis, type ProjectRecord } from "../api";

type NewProjectProps = {
  onBack: () => void;
  onSave: (project: {
    title: string;
    client: string;
    request: string;
    analysis: AnalysisResult;
  }) => void;
};


function NewProject({ onBack, onSave }: NewProjectProps) {
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [request, setRequest] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [createdProject, setCreatedProject] = useState<ProjectRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyse = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setAnalysis(null);
    setCreatedProject(null);

    if (!request.trim()) {
      setError("Please enter the client's project request.");
      return;
    }

    setLoading(true);

    try {
      const result = await createProjectAnalysis({
        project_title: title.trim(),
        client_name: client.trim(),
        original_request: request.trim(),
      });
      setCreatedProject(result);
      setAnalysis({
        project_overview: result.project_overview,
        confirmed: result.confirmed,
        unclear: result.unclear,
        missing: result.missing,
        deliverables: result.deliverables,
        clarification_questions: result.clarification_questions,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to analyse this project.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (!analysis) return;

    onSave({
      title: title.trim(),
      client: client.trim(),
      request: request.trim(),
      analysis,
      projectId: createdProject?.id,
      status: createdProject?.status,
      createdAt: createdProject?.created_at,
    });
  };

  return (
    <main className="new-project-page">
      <header className="new-project-header">
        <button type="button" className="new-project-back" onClick={onBack}>
          ← Back to dashboard
        </button>
        <span className="dashboard-eyebrow">BRIEFREADY WORKSPACE</span>
      </header>

      <section className="new-project-intro">
        <span className="dashboard-eyebrow">✳ START WITH CLARITY</span>
        <h1>Create a New Project</h1>
        <p>
          Add your client's request and let BriefReady turn it into
          structured project intelligence.
        </p>
      </section>

      <form className="new-project-form" onSubmit={handleAnalyse}>
        <div className="new-project-form-heading">
          <span>01</span>
          <div>
            <h2>Project details</h2>
            <p>Start by giving your project a name and client details.</p>
          </div>
        </div>

        <div className="new-project-fields">
          <div className="new-project-field">
            <label htmlFor="project-title">Project name</label>
            <input
              id="project-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. E-commerce Website"
              required
            />
          </div>

          <div className="new-project-field">
            <label htmlFor="client-name">Client name</label>
            <input
              id="client-name"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="e.g. Olivia Sharma"
              required
            />
          </div>
        </div>

        <div className="new-project-form-heading request-heading">
          <span>02</span>
          <div>
            <h2>Client's original request</h2>
            <p>Paste the client's message without changing its meaning.</p>
          </div>
        </div>

        <div className="new-project-field">
          <label htmlFor="client-request">Project request</label>
          <textarea
            id="client-request"
            value={request}
            onChange={(e) => {
              setRequest(e.target.value);
              setAnalysis(null);
              setError("");
            }}
            placeholder="Paste your client's project requirements here..."
            rows={9}
            required
          />
          <span className="new-project-hint">
            Tip: Include the complete client message for better analysis.
          </span>
        </div>

        {error && <p className="new-project-error">{error}</p>}

        <button
          type="submit"
          className="new-project-analyse"
          disabled={loading || !request.trim()}
        >
          {loading ? "Analysing with BriefReady AI..." : "✳ Analyse Request →"}
        </button>
      </form>

      {analysis && (
        <section className="new-project-results">
          <div className="new-project-form-heading">
            <span>03</span>
            <div>
              <h2>Your project intelligence</h2>
              <p>
                AI analysis completed and saved to your workspace. Review it below.
              </p>
            </div>
          </div>

          <AnalysisResults analysis={analysis} />

          <button
            type="button"
            className="new-project-save"
            onClick={handleSave}
          >
            Save Project →
          </button>
        </section>
      )}
    </main>
  );
}

export default NewProject;
