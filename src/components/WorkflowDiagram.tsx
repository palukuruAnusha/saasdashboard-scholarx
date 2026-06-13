import './WorkflowDiagram.scss';
import { Settings, Zap, UserPlus, Database, Search } from 'lucide-react';

export default function WorkflowDiagram() {
  return (
    <div className="workflow-diagram-container">
      {/* Background dot grid pattern */}
      <div className="bg-pattern" />

      <div className="workflow-content">
        <div className="text-section">
          <h2>Already there when you arrive.</h2>
          <p>
            Open your email, the draft is ready to send. Walk into the call, you're already briefed. Type the question, the answer's already there.
          </p>
        </div>

        <div className="diagram-section">
          <div className="node-tree">
            {/* Start Node */}
            <div className="node node-trigger">
              <div className="node-icon"><Zap size={16} /></div>
              <span>New lead found</span>
            </div>
            
            <div className="connector-vertical" />

            {/* AI Node 1 */}
            <div className="node node-ai">
              <div className="node-header">
                <div className="node-title">
                  <div className="node-icon bg-blue"><Settings size={14} /></div>
                  <span>Activate PLG motion</span>
                </div>
                <div className="ai-badge">AI</div>
              </div>
              <div className="node-body">
                Does the company sell software to other businesses?
              </div>
            </div>

            <div className="condition-branch">
              <div className="branch-line" />
              <div className="condition-label">
                <Zap size={14} /> Yes, they are a B2B SaaS business
              </div>
              <div className="branch-line" />
            </div>

            {/* AI Node 2 */}
            <div className="node node-ai">
              <div className="node-header">
                <div className="node-title">
                  <div className="node-icon bg-blue"><Search size={14} /></div>
                  <span>Evaluate size of opportunity</span>
                </div>
                <div className="ai-badge">AI</div>
              </div>
              <div className="node-body">
                Did the company raise any funds recently?
              </div>
            </div>

            <div className="connector-vertical" />

            {/* AI Node 3 */}
            <div className="node node-ai">
              <div className="node-header">
                <div className="node-title">
                  <div className="node-icon bg-blue"><UserPlus size={14} /></div>
                  <span>Identify key stakeholders</span>
                </div>
                <div className="ai-badge">AI</div>
              </div>
              <div className="node-body">
                Who are the key stakeholders at the company?
              </div>
            </div>

          </div>

          <div className="side-card">
            <div className="card-header">
              <div className="company-logo">
                <Database size={20} color="white" />
              </div>
              <span>Basepoint</span>
            </div>
            <div className="card-details">
              <div className="detail-row">
                <span className="label">Domains</span>
                <span className="value pill-blue">basepoint.com</span>
              </div>
              <div className="detail-row">
                <span className="label">Name</span>
                <span className="value">Basepoint</span>
              </div>
              <div className="detail-row">
                <span className="label">Estimated ARR</span>
                <span className="value text-green">$1-10M</span>
              </div>
              <div className="detail-row">
                <span className="label">Location</span>
                <span className="value">California, USA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
