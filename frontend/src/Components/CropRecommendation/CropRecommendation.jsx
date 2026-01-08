import React, { useState } from 'react';
import './CropRecommendation.css'; 
import { Compass, Thermometer, Droplets, FlaskConical, CloudRain, Wheat, Download, Zap } from 'lucide-react';

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import html2canvas from "html2canvas";;

// Recharts imports for graphing (Added PieChart, Pie, Cell)
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
   CartesianGrid,
} from "recharts";

const NPKChart = ({ data }) => {
    // Transform data for Recharts: ['N', 'P', 'K'] - ignores the pH data point at index 3
    const chartData = data.slice(0, 3).map(item => ({ 
        name: item.nutrient,
        Current: item.current,
        Optimal_Min: item.optimal_min,
        Optimal_Max: item.optimal_max,
    }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: 'Nutrient Value', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                {/* Visualizing Current vs. Optimal Max */}
                <Bar dataKey="Optimal_Max" fill="#a5d6a7" name="Optimal Max" />
                <Bar dataKey="Current" fill="#388e3c" name="Current Level" />
            </BarChart>
        </ResponsiveContainer>
    );
};


const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF197C', '#19FFFF', '#FF1919', '#A0A0A0'];


const CropRecommender = () => {
    const [formData, setFormData] = useState({
        N: 90, P: 42, K: 43, temperature: 20.87, humidity: 82.0, ph: 6.5, rainfall: 202.93
    });
    const [recommendations, setRecommendations] = useState([]);
    const [analysis, setAnalysis] = useState(null); // Stores detailed NPK, tips, etc.
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(''); 
    const [activeTab, setActiveTab] = useState('summary');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setRecommendations([]); 
        setAnalysis(null);
        setErrorMessage(''); 
        setActiveTab('summary'); 

      const API_URL = 'http://127.0.0.1:4000/api/crop/recommend';


        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                const errorMsg = result.message || `HTTP Error ${response.status}.`;
                throw new Error(errorMsg);
            }

            setRecommendations(result.recommendations); 
            setAnalysis(result.analysis); 

        } catch (error) {
            console.error("Prediction Error:", error);
            setErrorMessage(error.message || 'Network request failed. Ensure the Python server is running.');
        } finally {
            setLoading(false);
        }
    };

const generatePDF = async () => {
  try {
    if (!recommendations || recommendations.length === 0) {
      alert("No crop recommendations available to export.");
      return;
    }

    console.log("DEBUG formData before PDF:", formData);

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // --- Header ---
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("SmartAgri Crop Recommendation Report", 105, 20, { align: "center" });
    doc.line(15, 25, 195, 25);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 15, 33);

    // --- Section 1: Soil & Environmental Parameters ---
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Soil & Environmental Parameters", 15, 43);

    const envData = [
      ["Soil pH", formData?.ph ?? "—"],
      ["Nitrogen (N)", formData?.N ?? formData?.nitrogen ?? "—"],
      ["Phosphorus (P)", formData?.P ?? formData?.phosphorus ?? "—"],
      ["Potassium (K)", formData?.K ?? formData?.potassium ?? "—"],
      ["Temperature (°C)", formData?.temperature ?? "—"],
      ["Humidity (%)", formData?.humidity ?? "—"],
      ["Rainfall (mm)", formData?.rainfall ?? "—"],
    ];

    autoTable(doc, {
      startY: 46,
      body: envData,
      theme: "plain",
      styles: { fontSize: 11, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: "bold" } },
    });

    let y = doc.lastAutoTable.finalY + 10;

    // --- Section 2: Top Recommended Crops ---
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Top Recommended Crops", 15, y);
    y += 5;

    const cropTable = recommendations.map((crop, i) => [
      i + 1,
      crop?.crop?.toUpperCase() || "—",
      crop?.confidence ? `${crop.confidence}%` : "—",
    ]);

    autoTable(doc, {
      startY: y,
      head: [["#", "Crop", "Confidence"]],
      body: cropTable,
      theme: "grid",
      styles: { fontSize: 11, cellPadding: 3 },
      headStyles: { fillColor: [46, 125, 50], textColor: 255 },
    });

    y = doc.lastAutoTable.finalY + 10;

    // --- Section 3: Chart & Overview on same page ---
    const chartDiv = document.getElementById("fertilityOverview");
    let yAfterChart = 40;

    if (chartDiv) {
      const canvas = await html2canvas(chartDiv, { scale: 3, backgroundColor: "#ffffff" });
      const imgData = canvas.toDataURL("image/png");

      const pageWidth = doc.internal.pageSize.getWidth();
      const imgWidth = pageWidth - 30;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      doc.addPage();
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Soil Fertility Chart", pageWidth / 2, 20, { align: "center" });
      doc.addImage(imgData, "PNG", 15, 30, imgWidth, imgHeight);

      yAfterChart = 30 + imgHeight + 15;
    }

    // --- Soil Fertility Overview ---
    if (yAfterChart > 250) {
      doc.addPage();
      yAfterChart = 30;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Soil Fertility Overview", 105, yAfterChart, { align: "center" });

    // Convert safely to numbers or leave blank
    const n = parseFloat(formData?.N ?? formData?.nitrogen) || null;
    const p = parseFloat(formData?.P ?? formData?.phosphorus) || null;
    const k = parseFloat(formData?.K ?? formData?.potassium) || null;

    const fertilityData = [
      ["Nutrient", "Current", "Optimal Range", "Status"],
      ["Nitrogen (N)", n !== null ? n.toFixed(2) : "—", "75.0 - 95.0", n !== null && n >= 75 && n <= 95 ? "Optimal" : "Check"],
      ["Phosphorus (P)", p !== null ? p.toFixed(2) : "—", "35.0 - 60.0", p !== null && p >= 35 && p <= 60 ? "Optimal" : "Check"],
      ["Potassium (K)", k !== null ? k.toFixed(2) : "—", "35.0 - 45.0", k !== null && k >= 35 && k <= 45 ? "Optimal" : "Check"],
    ];

    autoTable(doc, {
      startY: yAfterChart + 10,
      head: [fertilityData[0]],
      body: fertilityData.slice(1),
      theme: "grid",
      headStyles: { fillColor: [46, 125, 50], textColor: 255, halign: "center" },
      bodyStyles: { halign: "center" },
    });

    y = doc.lastAutoTable.finalY + 10;

    // --- Section 4: Tips ---
    if (analysis?.tips?.length > 0) {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Actionable Management Tips", 15, y);
      y += 8;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      analysis.tips.forEach((tip) => {
        const wrapped = doc.splitTextToSize(`• ${tip}`, 180);
        doc.text(wrapped, 20, y);
        y += wrapped.length * 6;
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });
    }

    // --- Footer ---
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
      "Generated using SmartAgri AI — Empowering Precision Agriculture",
      105,
      290,
      { align: "center" }
    );

    doc.save(`Crop_Recommendation_Report_${new Date().toLocaleDateString()}.pdf`);
  } catch (err) {
    console.error("PDF generation failed:", err);
    alert("PDF generation failed: " + err.message);
  }
};


    const renderActiveTabContent = () => {
        if (!analysis || recommendations.length === 0) return null;

        // Determine which content block to show based on activeTab state
        if (activeTab === 'summary') {
            return renderSummaryContent(analysis, recommendations, formData, true); // true for display/interactive
        } else if (activeTab === 'fertility') {
            return renderFertilityContent(analysis, true);
        } else if (activeTab === 'tips') {
            return renderTipsContent(analysis, true);
        }
        return null;
    };

    
    const renderAllContentForPDF = () => {
        if (!analysis || recommendations.length === 0) return null;

        return (
            <div id="results-all-content" style={{display: 'flex', flexDirection: 'column', flexGrow: 1, padding: '15px', background: '#ceeeb9'}}>
                {/* Professional Title and Metadata */}
                <div style={{ marginBottom: '20px', borderBottom: '3px solid #4CAF50', paddingBottom: '10px' }}>
                    <h1 style={{ color: '#2e7d32', margin: 0 }}>AI-Driven Crop Fertility Report</h1>
                    <p style={{ margin: '5px 0 0 0', fontSize: '0.9em', color: '#556b2f' }}>
                        Generated: {new Date().toLocaleDateString()} | Best Crop: {recommendations[0].crop.toUpperCase()}
                    </p>
                    <p style={{ margin: '5px 0 0 0', fontWeight: 'bold' }}>
                        Overall Fertility Class: <span style={{ color: '#c62828' }}>LOW</span>
                    </p>
                </div>

                {/* 1. TOP 9 LIST (Visible in PDF) */}
                <div className="results-container" style={{ marginBottom: '20px' }}>
                    <h3 style={{ color: '#2e7d32', borderBottom: '1px solid #cde5cd', paddingBottom: '5px' }}>Top Predicted Crops</h3>
                    <ul className="recommendations-list">
                        {recommendations.map((item, index) => (
                            <li key={index} className="recommendation-tile" style={{ pointerEvents: 'none' }}>
                                <span>{index + 1}. <strong>{item.crop.toUpperCase()}</strong></span>
                                <span className="confidence">{item.confidence}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 2. SUMMARY (Hidden in Interactive View, Visible in PDF) */}
                <div id="summary-content-pdf" style={{ display: activeTab === 'summary' ? 'block' : 'none' }}>
                    <h3 style={{ color: '#2e7d32', borderBottom: '1px solid #cde5cd', paddingBottom: '5px', marginTop: '20px' }}>Summary & Confidence Distribution</h3>
                    {renderSummaryContent(analysis, recommendations, formData, false)} {/* false for PDF/non-interactive */}
                </div>

                <div id="fertility-content-pdf" style={{ display: activeTab === 'fertility' ? 'block' : 'none' }}>
                    <h3 style={{ color: '#2e7d32', borderBottom: '1px solid #cde5cd', paddingBottom: '5px', marginTop: '20px' }}>Soil Nutrient Analysis (Current vs. Optimal)</h3>
                    {renderFertilityContent(analysis, false)}
                </div>
                <div id="tips-content-pdf" style={{ display: activeTab === 'tips' ? 'block' : 'none' }}>
                    <h3 style={{ color: '#2e7d32', borderBottom: '1px solid #cde5cd', paddingBottom: '5px', marginTop: '20px' }}>Actionable Management Recommendations</h3>
                    {renderTipsContent(analysis, false)}
                </div>

            </div>
        );
    };


 const renderSummaryContent = (analysis, recommendations, formData, isInteractive) => {
    const bestCrop = recommendations[0].crop;
    const bestCropConfidence = recommendations[0].confidence;
    const phStatus = analysis.fertility_level[3]?.status;

    const pieData = recommendations.map(item => ({
        name: item.crop,
        value: item.value,
    }));
    const displayPieData = pieData.filter(item => item.value >= 1);

    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        if (percent < 0.05) return null;
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
                style={{ fontWeight: 'bold', fontSize: '0.8em' }}
            >
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="tab-content" style={{ padding: '20px', width: '100%' }}>
           
            <h4 style={{ color: '#2e7d32', fontSize: '1.2em', marginBottom: '10px' }}>
                Crop Recommendation Summary
            </h4>
            <p style={{ fontSize: '0.9em', color: '#556b2f', marginBottom: '20px' }}>
                The chart shows the confidence distribution of potential crops based on soil and environmental data.
            </p>

<div id="fertilityOverview">
  <div
    style={{
      display: 'flex',
      flexDirection: 'row',
      gap: '40px',
      justifyContent: 'space-evenly',
      alignItems: 'stretch',
      flexWrap: 'nowrap',
      width: '100%',
    }}
  >

    <div style={{ flex: '1 1 50%', minWidth: '400px', height: '340px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={displayPieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            fill="#8884d8"
            labelLine={false}
            label={isInteractive ? renderCustomizedLabel : undefined}
          >
            {displayPieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
          <Legend layout="vertical" align="right" verticalAlign="middle" />
        </PieChart>
      </ResponsiveContainer>
    </div>

    {/* 🔹 Summary Info Section (50%) */}
    <div
      style={{
        flex: '1 1 50%',
        minWidth: '400px',
        textAlign: 'left',
        padding: '10px 30px',
        fontSize: '1em',
        color: '#333',
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <p style={{ fontSize: '1.1em', fontWeight: 'bold' }}>
        Best Match: <span style={{ color: '#2e7d32' }}>{bestCrop.toUpperCase()}</span>
      </p>
      <p>
        Confidence: <span className="confidence">{bestCropConfidence}</span>
      </p>
      <p>
        Current pH:{' '}
        <span className={`status-${phStatus ? phStatus.toLowerCase() : 'low'}`}>
          {formData.ph.toFixed(2)}
        </span>
      </p>
      <p>Current Temp: {formData.temperature.toFixed(1)}°C</p>
    </div>
  </div>
</div>

        </div>
    );
};


    const renderFertilityContent = (analysis, isInteractive) => (
        <div className="tab-content">
            <h4 style={{ color: '#2e7d32' }}>NPK & pH Status Overview</h4>
            <p style={{fontSize: '0.9em', color: '#556b2f'}}>Chart shows current NPK levels against the calculated optimal maximum for the recommended crop.</p>
            <NPKChart data={analysis.fertility_level} />

            <div className="fertility-status" style={{flexDirection: isInteractive ? 'row' : 'column', gap: isInteractive ? '20px' : '10px'}}>
                {analysis.fertility_level.map((item) => (
                    <div key={item.nutrient} className="fertility-item" style={{textAlign: isInteractive ? 'center' : 'left', borderBottom: isInteractive ? 'none' : '1px dotted #ccc'}}>
                        <span style={{fontWeight: 'bold'}}>{item.nutrient} Level ({item.current.toFixed(2)}):</span>
                        <span className={`status-${item.status.toLowerCase()}`}>{item.status} (Optimal Range: {item.optimal_min.toFixed(1)}-{item.optimal_max.toFixed(1)})</span>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTipsContent = (analysis) => (
        <div className="tab-content">
            <ul className="tip-list">
                {analysis.tips.map((tip, index) => (
                    <li key={index} style={{ pointerEvents: 'none' }}><Zap size={16} style={{marginRight: '5px', verticalAlign: 'middle', color: '#f9a825'}} /> {tip}</li>
                ))}
            </ul>
        </div>
    );


    return (
        <>
            
<h1 className='headh1'> 🌾 Soil Fertility Analysis and  CropRecommendation 🌾  </h1>
            <div className="card input-card">
                <form onSubmit={handleSubmit} className="crop-form">
                    <h2>Input Soil & Climate Data</h2>

                    <div className="input-group">
                        <label htmlFor="N"><Compass size={16} style={{marginRight: '5px',}}/>Nitrogen Ratio (N)</label>
                        <input type="number" id="N" name="N" value={formData.N} onChange={handleChange} step="any" placeholder="90" required style={{backgroundColor:'white'}} />
                    </div>
                
                    <div className="input-group">
                        <label htmlFor="P"><Compass size={16} style={{marginRight: '5px'}}/>Phosphorus Ratio (P)</label>
                        <input type="number" id="P" name="P" value={formData.P} onChange={handleChange} step="any" placeholder="42" required style={{backgroundColor:'white'}}/>
                    </div>

                    <div className="input-group">
                        <label htmlFor="K"><Compass size={16} style={{marginRight: '5px'}}/>Potassium Ratio (K)</label>
                        <input type="number" id="K" name="K" value={formData.K} onChange={handleChange} step="any" placeholder="43" required style={{backgroundColor:'white'}}/>
                    </div>

                    <div className="input-group">
                        <label htmlFor="temperature"><Thermometer size={16} style={{marginRight: '5px'}}/>Temperature (°C)</label>
                        <input type="number" id="temperature" name="temperature" value={formData.temperature} onChange={handleChange} step="any" placeholder="20.87" required style={{backgroundColor:'white'}}/>
                    </div>

                    <div className="input-group">
                        <label htmlFor="humidity"><Droplets size={16} style={{marginRight: '5px'}}/>Humidity (%)</label>
                        <input type="number" id="humidity" name="humidity" value={formData.humidity} onChange={handleChange} step="any" placeholder="82.00" required style={{backgroundColor:'white'}}/>
                 </div>
                    <div className="input-group">
                        <label htmlFor="ph"><FlaskConical size={16} style={{marginRight: '5px'}}/>pH Value</label>
                        <input type="number" id="ph" name="ph" value={formData.ph} onChange={handleChange} step="any" placeholder="6.50" required style={{backgroundColor:'white'}}/>
                    </div>


                    <div className="input-group">
                        <label htmlFor="rainfall"><CloudRain size={16} style={{marginRight: '5px'}}/>Rainfall (mm)</label>
                        <input type="number" id="rainfall" name="rainfall" value={formData.rainfall} onChange={handleChange} step="any" placeholder="202.93" required style={{backgroundColor:'white'}}/>
                    </div>
                    
                    <button type="submit" disabled={loading}>
                        {loading ? (
                            <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                <Wheat size={16} style={{marginRight: '8px'}} /> Calculating...
                            </span>
                        ) : 'Get Top Crop Recommendations'}
                    </button>
                </form>
            </div>
            
            <div className="card results-card">
                
               
                <div style={{display: 'flex', flexDirection: 'column', flexGrow: 1}}>
                    <h2 >Top Recommendations & Analysis</h2>
                    
                    {errorMessage && (<p className="error-message">{errorMessage}</p>)}

                    {recommendations.length > 0 ? (
                        <>
                           
                            <div className="results-container">
                                <h3 style={{marginTop: '0',marginBottom:'10px'}}>Top Predicted Crops</h3>
                                <ul className="recommendations-list">
                                    {recommendations.map((item, index) => (
                                        <li key={index} className="recommendation-tile">
                                            <span>{index + 1}. <strong>{item.crop.toUpperCase()}</strong></span>
                                            <span className="confidence">{item.confidence}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                          
                            <h3 style={{marginTop: '20px', color: '#2e7d32'}}>Detailed Analysis for: {recommendations[0].crop.toUpperCase()}</h3>
                            <div className="tabs">
                                <button className={`tab-button ${activeTab === 'summary' ? 'active' : ''}`} onClick={() => setActiveTab('summary')}>Summary</button>
                                <button className={`tab-button ${activeTab === 'fertility' ? 'active' : ''}`} onClick={() => setActiveTab('fertility')}>Fertility Chart</button>
                                <button className={`tab-button ${activeTab === 'tips' ? 'active' : ''}`} onClick={() => setActiveTab('tips')}>Tips & Advice</button>
                            </div>

                            {renderActiveTabContent()}

                        </>
                    ) : (
                        <p style={{marginTop: 'auto', marginBottom: 'auto', color: '#777'}}>
                            Enter your soil and climate data on the left to get started!
                        </p>
                    )}
                </div>

              
                <div style={{position: 'absolute', top: '-9999px', left: '-9999px'}}>
                    {renderAllContentForPDF()}
                </div>

                {recommendations.length > 0 && (
                    <button 
                        onClick={generatePDF} 
                        className="download-report-btn"
                    >
                        <Download size={18} /> Download Comprehensive Report (PDF)
                    </button>
                )}
            </div>
        </>
    );
};

export default CropRecommender;

