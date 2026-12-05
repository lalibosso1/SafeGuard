import "./Dashboard.css";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const data = [
    { name: "Semana 1", total: 1000, nordeste: 230, sul: 400, sudeste: 370 },
    { name: "Semana 2", total: 1100, nordeste: 300, sul: 450, sudeste: 350 },
    { name: "Semana 3", total: 900, nordeste: 220, sul: 380, sudeste: 300 },
    { name: "Semana 4", total: 1300, nordeste: 350, sul: 500, sudeste: 450 },
  ];

  const [region, setRegion] = useState("total");

  const totalAll = data.reduce((sum, d) => sum + d[region], 0);
  const percent = ((totalAll / data.reduce((s, d) => s + d.total, 0)) * 100).toFixed(0);

  const colors = {
    total: "url(#colorTotal)",
    nordeste: "url(#colorNordeste)",
    sul: "url(#colorSul)",
    sudeste: "url(#colorSudeste)",
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div className="dashboard-container">
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <p className="card-label">PRODUTO MAIS VENDIDO</p>
            <h2 className="card-title green">Coca Cola 200ml</h2>
            <p className="card-change positive">+12%</p>
          </div>

          <div className="dashboard-card">
            <p className="card-label">PRODUTO ENCALHADO</p>
            <h2 className="card-title red">0 vendas</h2>
            <p className="card-sub">no último mês</p>
          </div>

          <div className="dashboard-card">
            <p className="card-label">VENDAS TOTAIS (mês)</p>
            <h2 className="card-title green">R$42.300,60</h2>
          </div>

          <div className="dashboard-card">
            <p className="card-label">VARIAÇÃO SEMANAL</p>
            <h2 className="card-title green">+13%</h2>
          </div>
        </div>

        <div className="dashboard-graph-section">
          <div className="region-segment">
            <h3>SEGMENTAÇÃO POR REGIÃO</h3>
            <div className="region-buttons-vertical">
              {["total", "nordeste", "sul", "sudeste"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={region === r ? "active" : ""}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="region-info">
              <p className="region-total">
                Total Região: <span>{totalAll}</span>
              </p>
              <p className="region-percent">
                Participação: <span>{percent}%</span>
              </p>
            </div>
          </div>

          <div className="dashboard-graph">
            <div className="graph-header">
              <span>DESEMPENHO POR SEMANA</span>
            </div>
            <div className="graph-body">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#4CAF50" stopOpacity={0.2}/>
                    </linearGradient>
                    <linearGradient id="colorNordeste" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#007bff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#007bff" stopOpacity={0.2}/>
                    </linearGradient>
                    <linearGradient id="colorSul" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff9800" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ff9800" stopOpacity={0.2}/>
                    </linearGradient>
                    <linearGradient id="colorSudeste" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" satopColor="#9c27b0" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#9c27b0" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>

                  <XAxis dataKey="name" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                 <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.1)" }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const totalSemana = payload[0].payload.total;
                        const valorRegiao = payload[0].value;
                        const percentual = Math.round((valorRegiao / totalSemana) * 100);

                        return (
                          <div
                            style={{
                              backgroundColor: "#1e2f28",
                              color: "#fff",
                              padding: "10px 14px",
                              borderRadius: "8px",
                              border: "none",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                              fontSize: "0.85rem",
                              fontWeight: 500,
                            }}
                          >
                            <p style={{ margin: 0 }}>
                              <strong>{payload[0].payload.name}</strong>
                            </p>
                            <p style={{ margin: 0 }}>
                              {percentual}% da região {region.toUpperCase()}
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey={region} fill={colors[region]} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
