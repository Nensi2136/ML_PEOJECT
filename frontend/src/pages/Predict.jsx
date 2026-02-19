import React, { useState } from 'react'
import axios from 'axios'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import { AlertCircle, CheckCircle2, ChevronRight, RefreshCcw } from 'lucide-react'

const Predict = () => {
    const [formData, setFormData] = useState({
        age: '', gender: '1', height: '', weight: '',
        ap_hi: '', ap_lo: '', cholesterol: '1',
        gluc: '1', smoke: '0', alco: '0', active: '1'
    })
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        if (formData.age < 1 || formData.age > 100) {
            setError('Please enter an age between 1 and 100.')
            setLoading(false)
            return
        }
        try {
            const response = await axios.post('http://localhost:5000/predict', formData)
            setResult(response.data)
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to connect to the analysis engine.')
        } finally {
            setLoading(false)
        }
    }

    const reset = () => {
        setResult(null)
        setFormData({
            age: '', gender: '1', height: '', weight: '',
            ap_hi: '', ap_lo: '', cholesterol: '1',
            gluc: '1', smoke: '0', alco: '0', active: '1'
        })
    }

    const chartData = result ? [
        { name: 'Risk', value: result.probability },
        { name: 'Healthy', value: 100 - result.probability }
    ] : []

    const COLORS = result?.status === 1 ? ['#ef4444', '#1e293b'] : ['#22c55e', '#1e293b']

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            {!result ? (
                <form className="glass-card" onSubmit={handleSubmit}>
                    <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <AlertCircle color="var(--primary)" /> Risk Profile Analysis
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="input-field">
                            <label>Age (Years)</label>
                            <input type="number" name="age" value={formData.age} onChange={handleChange} min="1" max="100" required />
                        </div>
                        <div className="input-field">
                            <label>Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="1">Female</option>
                                <option value="2">Male</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Height (cm)</label>
                            <input type="number" name="height" value={formData.height} onChange={handleChange} required />
                        </div>
                        <div className="input-field">
                            <label>Weight (kg)</label>
                            <input type="number" step="0.1" name="weight" value={formData.weight} onChange={handleChange} required />
                        </div>
                        <div className="input-field">
                            <label>Systolic BP (ap_hi)</label>
                            <input type="number" name="ap_hi" value={formData.ap_hi} onChange={handleChange} required />
                        </div>
                        <div className="input-field">
                            <label>Diastolic BP (ap_lo)</label>
                            <input type="number" name="ap_lo" value={formData.ap_lo} onChange={handleChange} required />
                        </div>
                        <div className="input-field">
                            <label>Cholesterol</label>
                            <select name="cholesterol" value={formData.cholesterol} onChange={handleChange}>
                                <option value="1">Normal</option>
                                <option value="2">Above Normal</option>
                                <option value="3">Well Above</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Glucose</label>
                            <select name="gluc" value={formData.gluc} onChange={handleChange}>
                                <option value="1">Normal</option>
                                <option value="2">Above Normal</option>
                                <option value="3">Well Above</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Smoking</label>
                            <select name="smoke" value={formData.smoke} onChange={handleChange}>
                                <option value="0">No</option>
                                <option value="1">Yes</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Alcohol</label>
                            <select name="alco" value={formData.alco} onChange={handleChange}>
                                <option value="0">No</option>
                                <option value="1">Yes</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Physical Activity</label>
                            <select name="active" value={formData.active} onChange={handleChange}>
                                <option value="1">Active</option>
                                <option value="0">Sedentary</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="btn-primary" style={{ marginTop: '2rem', width: '100%', justifyContent: 'center' }} disabled={loading}>
                        {loading ? 'Analyzing...' : 'Run Analysis Pipeline'} <ChevronRight size={20} />
                    </button>
                    {error && <p style={{ color: 'var(--danger)', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
                </form>
            ) : (
                <div className="glass-card result-view" style={{ textAlign: 'center' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        {result.status === 1 ? (
                            <AlertCircle size={64} color="var(--danger)" style={{ marginBottom: '1rem' }} />
                        ) : (
                            <CheckCircle2 size={64} color="var(--success)" style={{ marginBottom: '1rem' }} />
                        )}
                        <h2 style={{ fontSize: '2.5rem' }}>{result.prediction}</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Confidence Level: {result.probability}%</p>
                    </div>

                    <div style={{ height: '300px', width: '100%', marginBottom: '2rem' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="glass-card" style={{ padding: '1rem' }}>
                            <h4 style={{ color: 'var(--text-muted)' }}>Risk Score</h4>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: result.status === 1 ? 'var(--danger)' : 'var(--success)' }}>
                                {result.probability}%
                            </div>
                        </div>
                        <div className="glass-card" style={{ padding: '1rem' }}>
                            <h4 style={{ color: 'var(--text-muted)' }}>Status</h4>
                            <div style={{ fontSize: '1.2rem', fontWeight: '600', marginTop: '0.5rem' }}>
                                {result.status === 1 ? 'Critical Action' : 'Healthy Profile'}
                            </div>
                        </div>
                    </div>

                    <button className="btn-primary" onClick={reset} style={{ marginTop: '2.5rem', background: 'var(--bg-dark)', border: '1px solid var(--glass-border)' }}>
                        <RefreshCcw size={18} /> New Analysis
                    </button>
                </div>
            )}

            <style>{`
        .input-field { display: flex; flex-direction: column; gap: 0.5rem; }
        .input-field label { font-size: 0.9rem; color: var(--text-muted); font-weight: 500; }
        .input-field input, .input-field select {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--glass-border);
          padding: 0.75rem;
          border-radius: 0.5rem;
          color: white;
          outline: none;
          transition: border-color 0.3s;
        }
        .input-field input:focus, .input-field select:focus { border-color: var(--primary); }
      `}</style>
        </div>
    )
}

export default Predict
