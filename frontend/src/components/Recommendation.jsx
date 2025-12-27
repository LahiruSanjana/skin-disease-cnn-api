import React from 'react';

const Recommendation = ({ risk, condition }) => {
    if (!risk) return null;

    const formatCondition = (name) => {
        return name ? name.replace(/^(Ba|Fu|Vi)\s+/, '') : '';
    }

    const getSpecificAdvice = (cond) => {
        if (cond === "Unknown") return "We could not identify the condition. Please consult a dermatologist for a proper diagnosis.";
        
        const cleanCond = formatCondition(cond);
        switch(cleanCond) {
            case 'Cellulitis': return "Cellulitis is a bacterial infection. It requires antibiotic treatment. Consult a doctor.";
            case 'Impetigo': return "Impetigo is a contagious bacterial infection. Keep it covered and see a doctor.";
            case 'Athlete Foot': return "Athlete's Foot is fungal. Keep feet dry and use antifungal medication.";
            case 'Nail Fungus': return "Nail Fungus can be persistent. Topical or oral antifungals may be needed.";
            case 'Ringworm': return "Ringworm is a fungal infection. Antifungal creams are usually effective.";
            case 'Chickenpox': return "Chickenpox is viral and contagious. Rest and stay hydrated. Avoid scratching.";
            case 'Shingles': return "Shingles is a viral reactivation. Antiviral medication can help if started early.";
            default: return null;
        }
    }

    const getRecommendation = (riskLevel) => {
        switch (riskLevel) {
            case 'High':
                return {
                    text: "Seek professional medical attention immediately. Do not rely on self-diagnosis.",
                    color: "error"
                };
            case 'Moderate':
                return {
                    text: "Monitor the symptoms closely. If condition worsens or persists, consult a dermatologist.",
                    color: "warning"
                };
            case 'Low':
                return {
                    text: "Condition appears effectively benign. Maintain good hygiene and observe for changes.",
                    color: "success"
                };
            case 'Unknown':
                return {
                    text: "The condition is not recognized by our model. It is recommended to see a doctor.",
                    color: "neutral"
                };
            default:
                return { text: "", color: "" };
        }
    };

    const rec = getRecommendation(risk);
    const specificAdvice = condition ? getSpecificAdvice(condition) : null;

    return (
        <div className={`recommendation-box ${rec.color}`}>
            <h4>Recommendation</h4>
            <p>{rec.text}</p>
            {specificAdvice && (
                <p style={{ marginTop: '0.5rem', fontWeight: '500' }}>
                    Specific Advice: {specificAdvice}
                </p>
            )}
        </div>
    );
};

export default Recommendation;
