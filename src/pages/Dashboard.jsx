import React, { useEffect } from 'react';
import { initCharts } from '../v4/charts.js';

export default function Dashboard() {
  useEffect(() => {
    // Run chart initialization on mount
    initCharts();
  }, []);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-pretitle">Overview</div>
            <h1 className="page-title">Dashboard</h1>
          </div>
          <div className="page-actions">
            <button className="btn btn-outline" onClick={() => alert('New View Action')}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '14px', height: '14px', marginRight: '5px' }}>
                <path d="M8 2v12M2 8h12"/>
              </svg>
              New view
            </button>
            <button className="btn btn-primary" onClick={() => alert('Create Report Action')}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" style={{ width: '14px', height: '14px', marginRight: '5px' }}>
                <path d="M4 8h8M8 4v8"/>
              </svg>
              Create report
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="row col-3">
        <div className="card">
          <div className="stat">
            <div className="stat-icon teal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Total Users</div>
              <div className="stat-value-row">
                <span className="stat-value">2,500</span>
                <span className="stat-change up">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9V3M3 6l3-3 3 3"/>
                  </svg>
                  12%
                </span>
              </div>
              <div className="stat-subtext">342 new this week</div>
            </div>
            <div className="stat-spark">
              <div className="bar" style={{ height: '40%' }}></div>
              <div className="bar" style={{ height: '55%' }}></div>
              <div className="bar" style={{ height: '45%' }}></div>
              <div className="bar" style={{ height: '60%' }}></div>
              <div className="bar" style={{ height: '50%' }}></div>
              <div className="bar" style={{ height: '70%' }}></div>
              <div className="bar" style={{ height: '65%' }}></div>
              <div className="bar" style={{ height: '80%' }}></div>
              <div className="bar" style={{ height: '75%' }}></div>
              <div className="bar" style={{ height: '90%' }}></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="stat">
            <div className="stat-icon blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Avg Session</div>
              <div className="stat-value-row">
                <span className="stat-value">
                  123.5
                  <span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--text-muted)', marginLeft: '1px' }}>min</span>
                </span>
                <span className="stat-change up">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9V3M3 6l3-3 3 3"/>
                  </svg>
                  8%
                </span>
              </div>
              <div className="stat-subtext">+14min from last week</div>
            </div>
            <div className="stat-spark">
              <div className="bar" style={{ height: '50%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '40%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '65%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '55%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '70%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '60%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '80%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '75%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '85%', background: 'var(--blue)' }}></div>
              <div className="bar" style={{ height: '90%', background: 'var(--blue)' }}></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="stat">
            <div className="stat-icon yellow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Projects</div>
              <div className="stat-value-row">
                <span className="stat-value">1,240</span>
                <span className="stat-change down">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 3v6M3 6l3 3 3-3"/>
                  </svg>
                  3%
                </span>
              </div>
              <div className="stat-subtext">78 shipped today</div>
            </div>
            <div className="stat-spark">
              <div className="bar" style={{ height: '80%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '70%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '75%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '60%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '65%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '50%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '55%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '45%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '40%', background: 'var(--yellow)' }}></div>
              <div className="bar" style={{ height: '35%', background: 'var(--yellow)' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row col-3">
        <div className="card">
          <div className="stat">
            <div className="stat-icon green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Revenue</div>
              <div className="stat-value-row">
                <span className="stat-value">$24,567</span>
                <span className="stat-change up">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9V3M3 6l3-3 3 3"/>
                  </svg>
                  18%
                </span>
              </div>
              <div className="stat-subtext">$3,218 today</div>
            </div>
          </div>
          <div style={{ padding: '0 16px 12px' }}>
            <div className="progress-thin">
              <div className="bar" style={{ width: '75%', background: 'var(--green)' }}></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="stat">
            <div className="stat-icon red">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Conversions</div>
              <div className="stat-value-row">
                <span className="stat-value">2,315</span>
                <span className="stat-change up">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9V3M3 6l3-3 3 3"/>
                  </svg>
                  5%
                </span>
              </div>
              <div className="stat-subtext">Rate: 4.2%</div>
            </div>
          </div>
          <div style={{ padding: '0 16px 12px' }}>
            <div className="progress-thin">
              <div className="bar" style={{ width: '42%', background: 'var(--red)' }}></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="stat">
            <div className="stat-icon purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Page Views</div>
              <div className="stat-value-row">
                <span className="stat-value">47,325</span>
                <span className="stat-change up">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M6 9V3M3 6l3-3 3 3"/>
                  </svg>
                  22%
                </span>
              </div>
              <div className="stat-subtext">6,854 unique visitors</div>
            </div>
          </div>
          <div style={{ padding: '0 16px 12px' }}>
            <div className="progress-thin">
              <div className="bar" style={{ width: '68%', background: 'var(--purple)' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Network activities & Recent Feed */}
      <div className="row col-8-4">
        <div className="card">
          <div className="chart-header">
            <div className="chart-header-left">
              <div className="card-title">Network Activities</div>
              <div className="chart-stat" style={{ marginTop: '8px' }}>
                6,782 <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--green)' }}>↑ 7%</span>
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Total sessions this week</div>
            </div>
            <div className="chart-tabs">
              <button className="chart-tab active">7 days</button>
              <button className="chart-tab">30 days</button>
              <button className="chart-tab">90 days</button>
            </div>
          </div>
          <div className="chart-area">
            {/* The ECharts initialization script targets this div based on the data-chart attribute */}
            <div data-chart="dashboard-network" style={{ width: '100%', height: '100%' }}></div>
          </div>
          <div className="card-footer" style={{ display: 'flex', gap: '20px', fontSize: '11.5px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '10px', height: '3px', background: 'var(--primary)', borderRadius: '2px', display: 'inline-block' }}></span> Sessions
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '10px', height: '3px', background: 'var(--azure)', borderRadius: '2px', display: 'inline-block', opacity: .6 }}></span> Page views
            </span>
          </div>
        </div>

        {/* Activity feed */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Activity</div>
            <div className="card-options">
              <button className="card-opt-btn" aria-label="Card options">
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M3 7h8"/>
                </svg>
              </button>
            </div>
          </div>
          <div className="card-body" style={{ padding: '8px 16px' }}>
            <ul className="activity-list">
              <li className="activity-item">
                <div className="activity-avatar" style={{ background: 'linear-gradient(135deg,var(--primary),var(--primary-dk))' }}>SK</div>
                <div>
                  <div className="activity-body"><strong>Sarah K.</strong> placed a new order for $245.00</div>
                  <div className="activity-time">2 min ago</div>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-avatar" style={{ background: 'linear-gradient(135deg,var(--blue),#0550a0)' }}>MR</div>
                <div>
                  <div className="activity-body"><strong>Michael R.</strong> registered a new account</div>
                  <div className="activity-time">18 min ago</div>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-avatar" style={{ background: 'linear-gradient(135deg,var(--green),#1a8a32)' }}>SY</div>
                <div>
                  <div className="activity-body"><strong>Payment</strong> processed — Invoice #4521</div>
                  <div className="activity-time">45 min ago</div>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-avatar" style={{ background: 'linear-gradient(135deg,var(--yellow),#c97f00)' }}>JL</div>
                <div>
                  <div className="activity-body"><strong>Jeffie L.</strong> reviewed <strong>Dashboard Kit</strong></div>
                  <div className="activity-time">1 hour ago</div>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-avatar" style={{ background: 'linear-gradient(135deg,var(--purple),#8a2da0)' }}>EL</div>
                <div>
                  <div className="activity-body"><strong>Emmy L.</strong> created project <strong>Morning Clock</strong></div>
                  <div className="activity-time">4 hours ago</div>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-avatar" style={{ background: 'linear-gradient(135deg,var(--red),#a82b2b)' }}>DS</div>
                <div>
                  <div className="activity-body"><strong>Shipment</strong> dispatched — Order #3847</div>
                  <div className="activity-time">6 hours ago</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recent Projects table */}
      <div className="row col-8-4">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Projects</div>
              <div className="card-subtitle">Latest 5 transactions</div>
            </div>
            <button className="btn btn-outline btn-sm">View All →</button>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="cell-mono">#7841</td>
                    <td>
                      <div className="cell-customer">
                        <div className="cell-avatar" style={{ background: 'var(--primary)' }}>JD</div>
                        <span className="cell-strong">John Doe</span>
                      </div>
                    </td>
                    <td>AdminLTE Pro</td>
                    <td className="cell-strong">$245</td>
                    <td><span className="status status-green">Paid</span></td>
                    <td>Feb 14</td>
                  </tr>
                  <tr>
                    <td className="cell-mono">#7840</td>
                    <td>
                      <div className="cell-customer">
                        <div className="cell-avatar" style={{ background: 'var(--azure)' }}>AS</div>
                        <span className="cell-strong">Anna Smith</span>
                      </div>
                    </td>
                    <td>Gentelella Theme</td>
                    <td className="cell-strong">$89</td>
                    <td><span className="status status-blue">Processing</span></td>
                    <td>Feb 13</td>
                  </tr>
                  <tr>
                    <td className="cell-mono">#7839</td>
                    <td>
                      <div className="cell-customer">
                        <div className="cell-avatar" style={{ background: 'var(--purple)' }}>RJ</div>
                        <span className="cell-strong">Robert Jones</span>
                      </div>
                    </td>
                    <td>Dashboard Pack</td>
                    <td className="cell-strong">$490</td>
                    <td><span className="status status-green">Paid</span></td>
                    <td>Feb 13</td>
                  </tr>
                  <tr>
                    <td className="cell-mono">#7838</td>
                    <td>
                      <div className="cell-customer">
                        <div className="cell-avatar" style={{ background: 'var(--yellow)' }}>EW</div>
                        <span className="cell-strong">Emily Wang</span>
                      </div>
                    </td>
                    <td>ArchitectUI</td>
                    <td className="cell-strong">$125</td>
                    <td><span className="status status-yellow">Pending</span></td>
                    <td>Feb 12</td>
                  </tr>
                  <tr>
                    <td className="cell-mono">#7837</td>
                    <td>
                      <div className="cell-customer">
                        <div className="cell-avatar" style={{ background: 'var(--red)' }}>MK</div>
                        <span className="cell-strong">Mark Kim</span>
                      </div>
                    </td>
                    <td>Bootstrap Bundle</td>
                    <td className="cell-strong">$67</td>
                    <td><span className="status status-red">Cancelled</span></td>
                    <td>Feb 11</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
