import React from 'react'
import { Cpu, Database, TrendingUp, Search, CheckCircle, BarChart, Scale, Activity } from 'lucide-react'

const About = () => {
    return (
        <div style={{ padding: '2rem 1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '3rem', fontWeight: '800' }}>The Machine Intelligence</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>
                    A deep dive into the architecture and data driving HeartAI.
                </p>
            </div>

            <div style={{ display: 'grid', gap: '3rem' }}>
                {/* Algorithm Section */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                    <section className="glass-card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Cpu color="var(--primary)" size={32} />
                            <h3 style={{ fontSize: '1.8rem' }}>Gradient Boosting Architecture</h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                            Our model leverages the power of Gradient Boosting Machines (GBM). Unlike standard models that try to find a single perfect solution, GBM builds hundreds of small, weak decision trees sequentially. Each new tree focuses on correcting the specific errors of the trees that came before it.
                        </p>
                        <ul style={{ color: 'var(--text-muted)', marginTop: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle size={16} color="var(--success)" /> Boosting Iterations: 100+
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle size={16} color="var(--success)" /> Learning Rate: 0.1
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle size={16} color="var(--success)" /> Robust to Outliers
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle size={16} color="var(--success)" /> Non-linear Detection
                            </li>
                        </ul>
                    </section>

                    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
                        <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--primary)' }}>70.36%</div>
                        <div style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: '600' }}>Overall Accuracy</div>
                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-around' }}>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>0.71</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Precision</div>
                            </div>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>0.70</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>F1-Score</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Data Section */}
                <section className="glass-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <Database color="var(--secondary)" size={32} />
                        <h3 style={{ fontSize: '1.8rem' }}>The Foundation: Cardio Train</h3>
                    </div>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                        The model was rigorously trained using the <strong>Cardio Train</strong> dataset, which comprises 70,000 patient records. This vast dataset allows the AI to recognize patterns across diverse demographics and clinical conditions.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '2rem' }}>
                        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' }}>
                            <div style={{ fontWeight: 'bold' }}>70k</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Records</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' }}>
                            <div style={{ fontWeight: 'bold' }}>12</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Features</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' }}>
                            <div style={{ fontWeight: 'bold' }}>Balanced</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target Class</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' }}>
                            <div style={{ fontWeight: 'bold' }}>Clinical</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Validated</div>
                        </div>
                    </div>
                </section>

                {/* Technical Specs */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    <div className="glass-card">
                        <Scale color="var(--primary)" size={24} style={{ marginBottom: '1rem' }} />
                        <h4>Feature Scaling</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            We use Robust Scaling to ensure the model isn't confused by extreme outliers in weight or blood pressure readings.
                        </p>
                    </div>
                    <div className="glass-card">
                        <TrendingUp color="var(--secondary)" size={24} style={{ marginBottom: '1rem' }} />
                        <h4>Predictive Value</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            The model calculates Mean Arterial Pressure (MAP) and BMI internally to capture advanced risk indicators.
                        </p>
                    </div>
                    <div className="glass-card">
                        <Activity color="var(--primary)" size={24} style={{ marginBottom: '1rem' }} />
                        <h4>Probability Mapping</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            Instead of a simple Yes/No, we provide a calibrated probability score representing the confidence in the risk detected.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
