import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, ShieldCheck, BarChart3, ArrowRight, HeartPulse, Microscope, Users, Zap } from 'lucide-react'

const Home = () => {
    const navigate = useNavigate()

    return (
        <div style={{ padding: '2rem 0' }}>
            {/* Hero Section */}
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h1 className="text-gradient" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', fontWeight: '800', lineHeight: '1.1' }}>
                    Heart Health <br /> AI Assistant
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto 3.5rem', lineHeight: '1.6' }}>
                    Empowering individuals with clinical-grade cardiovascular risk assessment.
                    Driven by Advanced Gradient Boosting algorithms trained on global datasets.
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '5rem' }}>
                    <button className="btn-primary" onClick={() => navigate('/predict')} style={{ fontSize: '1.2rem', padding: '1.2rem 3rem' }}>
                        Start Analysis <ArrowRight size={22} />
                    </button>
                </div>

                {/* Core Features */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', marginBottom: '6rem' }}>
                    <div className="glass-card" style={{ padding: '2.5rem' }}>
                        <Zap color="var(--primary)" size={40} style={{ marginBottom: '1.5rem' }} />
                        <h3>High Performance</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>Proprietary ML engine delivering results in under 200ms with 70%+ precision.</p>
                    </div>
                    <div className="glass-card" style={{ padding: '2.5rem' }}>
                        <ShieldCheck color="var(--secondary)" size={40} style={{ marginBottom: '1.5rem' }} />
                        <h3>Confidentiality</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>End-to-end encryption. Your medical data never leaves your browser environment.</p>
                    </div>
                    <div className="glass-card" style={{ padding: '2.5rem' }}>
                        <BarChart3 color="var(--primary)" size={40} style={{ marginBottom: '1.5rem' }} />
                        <h3>Data Visualization</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>Deep-dive into your risk profile with interactive probabilistic charts.</p>
                    </div>
                </div>

                {/* How it Works */}
                <section style={{ marginBottom: '6rem' }}>
                    <h2 style={{ fontSize: '2.8rem', marginBottom: '3rem' }}>The Intelligence Pipeline</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem', textAlign: 'left' }}>
                        <div style={{ flex: 1 }} className="glass-card">
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1rem' }}>01. Metrics Entry</div>
                            <p style={{ color: 'var(--text-muted)' }}>Input your vital clinical parameters including BP, Cholesterol, and Lifestyle habits.</p>
                        </div>
                        <ArrowRight size={32} color="var(--glass-border)" />
                        <div style={{ flex: 1 }} className="glass-card">
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '1rem' }}>02. AI Processing</div>
                            <p style={{ color: 'var(--text-muted)' }}>Gradient Boosting trees cross-reference 70,000+ historical cases to match your profile.</p>
                        </div>
                        <ArrowRight size={32} color="var(--glass-border)" />
                        <div style={{ flex: 1 }} className="glass-card">
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1rem' }}>03. Risk Report</div>
                            <p style={{ color: 'var(--text-muted)' }}>Receive an interactive probability breakdown and categorical risk assessment.</p>
                        </div>
                    </div>
                </section>

                {/* Vital Statistics */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem', textAlign: 'left' }}>
                    <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <HeartPulse size={28} color="var(--primary)" />
                            <h3>Why it Matters</h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                            Cardiovascular diseases are the leading cause of death globally. Early detection through AI-assisted
                            screening can identify risk factors before they lead to chronic complications.
                        </p>
                    </div>
                    <div className="glass-card" style={{ borderLeft: '4px solid var(--secondary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <Microscope size={28} color="var(--secondary)" />
                            <h3>Scientific Backing</h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                            Our model utilizes non-linear feature interaction detection, capturing subtle correlations
                            between blood pressure spikes and metabolic indicators that static charts miss.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
