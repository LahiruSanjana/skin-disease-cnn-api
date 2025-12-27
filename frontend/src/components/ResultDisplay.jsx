import React from 'react'

const ResultDisplay = ({ result }) => {
    if (!result) return null

    const { condition, confidence, risk } = result
    const confidencePercent = (confidence * 100).toFixed(1)

    if (condition === "Unknown") {
        return (
            <div className="result-container">
                <p className="eyebrow">Step 2</p>
                <h3>Analysis Result</h3>
                <div className="result-card unknown">
                    <div className="result-item full-width">
                        <span className="label">Status</span>
                        <span className="value highlight">Unidentified Condition</span>
                    </div>
                    <div className="result-item full-width">
                        <p className="message-text">
                            The analyzed image does not match any of the 7 specific skin diseases we are trained to detect with sufficient confidence.
                        </p>
                        <div style={{ marginTop: '1rem' }}>
                            <p className="message-text" style={{ marginBottom: '0.5rem' }}>Supported conditions:</p>
                            <ul style={{ paddingLeft: '1.5rem', margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <li>Cellulitis</li>
                                <li>Impetigo</li>
                                <li>Athlete's Foot</li>
                                <li>Nail Fungus</li>
                                <li>Ringworm</li>
                                <li>Chickenpox</li>
                                <li>Shingles</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const formatCondition = (name) => {
        return name.replace(/^(Ba|Fu|Vi)\s+/, '');
    }

    const getRiskClass = (riskLevel) => {
        switch (riskLevel) {
            case 'High':
                return 'pill danger'
            case 'Moderate':
                return 'pill warn'
            case 'Low':
                return 'pill safe'
            default:
                return 'pill'
        }
    }

    return (
        <div className="result-container">
            <p className="eyebrow">Step 2</p>
            <h3>Analysis Result</h3>
            <div className="result-card">
                <div className="result-item">
                    <span className="label">Condition</span>
                    <span className="value highlight">{formatCondition(condition)}</span>
                </div>
                <div className="result-item">
                    <span className="label">Confidence</span>
                    <span className="value">{confidencePercent}%</span>
                </div>
                <div className="result-item">
                    <span className="label">Risk Level</span>
                    <span className={getRiskClass(risk)}>{risk}</span>
                </div>
            </div>
        </div>
    )
}

export default ResultDisplay
