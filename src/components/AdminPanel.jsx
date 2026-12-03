import { useState } from 'react'
import { ADMIN_PASS_KEY, DEFAULT_CONFIG, DEFAULT_PASSCODE } from '../data/siteData'

const BLANK_SERVICE = {
  cat: 'solar',
  icon: '⚡',
  tagEn: 'New Service',
  tagUr: 'نئی سروس',
  titleEn: '',
  titleUr: '',
  textEn: '',
  textUr: '',
  msgEn: 'Hi Rashid, I want to inquire about this service.',
  msgUr: 'السلام علیکم راشد بھائی، مجھے اس سروس کی معلومات درکار ہیں۔',
}

const BLANK_JOB = {
  customer: '',
  phone: '',
  area: 'Mauripur',
  service: 'Solar Installation',
  amount: '',
  status: 'Pending',
  notes: '',
}

function getStoredPasscode() {
  try {
    return localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_PASSCODE
  } catch {
    return DEFAULT_PASSCODE
  }
}

export default function AdminPanel({ isOpen, onClose, config, onUpdateConfig, onNotify }) {
  const [authed, setAuthed] = useState(() => {
    try {
      return sessionStorage.getItem('rashid_admin_authed') === '1'
    } catch {
      return false
    }
  })
  const [passInput, setPassInput] = useState('')
  const [authError, setAuthError] = useState('')
  const [tab, setTab] = useState('records')
  const [newJob, setNewJob] = useState(BLANK_JOB)
  const [jobSearch, setJobSearch] = useState('')
  const [editingSvcId, setEditingSvcId] = useState(null)
  const [svcDraft, setSvcDraft] = useState(BLANK_SERVICE)
  const [newPass, setNewPass] = useState('')

  if (!isOpen) return null

  const handleLogin = (e) => {
    e.preventDefault()
    if (passInput.trim() === getStoredPasscode()) {
      setAuthed(true)
      setAuthError('')
      setPassInput('')
      try {
        sessionStorage.setItem('rashid_admin_authed', '1')
      } catch {}
    } else {
      setAuthError('Incorrect admin passcode. Please try again.')
    }
  }

  const handleLogout = () => {
    setAuthed(false)
    try {
      sessionStorage.removeItem('rashid_admin_authed')
    } catch {}
  }

  const updateSiteField = (field, value) => {
    onUpdateConfig({
      ...config,
      site: { ...config.site, [field]: value },
    })
  }

  const updateHeroField = (field, value) => {
    onUpdateConfig({
      ...config,
      hero: { ...config.hero, [field]: value },
    })
  }

  const handleAddJob = (e) => {
    e.preventDefault()
    if (!newJob.customer.trim()) return
    const entry = {
      ...newJob,
      id: `job-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    }
    onUpdateConfig({
      ...config,
      records: [entry, ...config.records],
    })
    setNewJob(BLANK_JOB)
    onNotify('Customer record added')
  }

  const updateJobStatus = (id, status) => {
    onUpdateConfig({
      ...config,
      records: config.records.map((r) => (r.id === id ? { ...r, status } : r)),
    })
    onNotify(`Updated status to ${status}`)
  }

  const deleteJob = (id) => {
    onUpdateConfig({
      ...config,
      records: config.records.filter((r) => r.id !== id),
    })
    onNotify('Record deleted')
  }

  const handleSaveService = (e) => {
    e.preventDefault()
    if (!svcDraft.titleEn.trim()) return
    if (editingSvcId) {
      onUpdateConfig({
        ...config,
        services: config.services.map((s) => (s.id === editingSvcId ? { ...s, ...svcDraft } : s)),
      })
      onNotify('Service updated')
    } else {
      const created = {
        ...svcDraft,
        id: `svc-${Date.now()}`,
        titleUr: svcDraft.titleUr.trim() || svcDraft.titleEn.trim(),
        textUr: svcDraft.textUr.trim() || svcDraft.textEn.trim(),
      }
      onUpdateConfig({
        ...config,
        services: [...config.services, created],
      })
      onNotify('New service added')
    }
    setEditingSvcId(null)
    setSvcDraft(BLANK_SERVICE)
  }

  const startEditService = (svc) => {
    setEditingSvcId(svc.id)
    setSvcDraft({ ...svc })
  }

  const deleteService = (id) => {
    if (config.services.length <= 1) {
      onNotify('At least one service must remain')
      return
    }
    onUpdateConfig({
      ...config,
      services: config.services.filter((s) => s.id !== id),
    })
    onNotify('Service removed')
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rashid-solar-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    onNotify('Backup exported')
  }

  const handleImportJson = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'))
        if (parsed.site && Array.isArray(parsed.services)) {
          onUpdateConfig({
            site: { ...DEFAULT_CONFIG.site, ...parsed.site },
            hero: { ...DEFAULT_CONFIG.hero, ...(parsed.hero || {}) },
            services: parsed.services,
            records: Array.isArray(parsed.records) ? parsed.records : [],
          })
          onNotify('Data imported successfully')
        } else {
          onNotify('Invalid backup file format')
        }
      } catch {
        onNotify('Could not read JSON file')
      }
    }
    reader.readAsText(file)
  }

  const handleChangePasscode = (e) => {
    e.preventDefault()
    if (newPass.trim().length < 4) {
      onNotify('Passcode must be at least 4 characters')
      return
    }
    try {
      localStorage.setItem(ADMIN_PASS_KEY, newPass.trim())
    } catch {}
    setNewPass('')
    onNotify('Admin passcode updated')
  }

  const filteredRecords = config.records.filter((r) => {
    const q = jobSearch.trim().toLowerCase()
    if (!q) return true
    return (
      r.customer.toLowerCase().includes(q) ||
      r.phone.toLowerCase().includes(q) ||
      r.area.toLowerCase().includes(q) ||
      r.service.toLowerCase().includes(q)
    )
  })

  return (
    <div className="admin-backdrop" role="dialog" aria-modal="true" aria-label="Admin Panel">
      <div className="admin-modal" dir="ltr">
        <div className="admin-head">
          <div>
            <span className="admin-kicker">Rashid Solar CMS</span>
            <h2>Admin Control Panel</h2>
          </div>
          <div className="admin-head-actions">
            {authed && (
              <button type="button" className="admin-btn ghost" onClick={handleLogout}>
                Lock
              </button>
            )}
            <button type="button" className="admin-close" aria-label="Close admin panel" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        {!authed ? (
          <form className="admin-login" onSubmit={handleLogin}>
            <p>Enter your admin passcode to update business data, payments, services, and customer jobs.</p>
            <input
              type="password"
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Enter admin passcode"
              autoFocus
            />
            {authError && <p className="admin-error">{authError}</p>}
            <button type="submit" className="primary-button">
              Unlock Dashboard →
            </button>
          </form>
        ) : (
          <>
            <div className="admin-tabs" role="tablist">
              {[
                ['records', `Jobs & Inquiries (${config.records.length})`],
                ['site', 'Site & Payments'],
                ['services', `Services (${config.services.length})`],
                ['backup', 'Security & Backup'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={tab === id ? 'admin-tab active' : 'admin-tab'}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="admin-body">
              {tab === 'records' && (
                <div className="admin-section">
                  <form className="admin-form-grid" onSubmit={handleAddJob}>
                    <h3>Enter New Customer / Job</h3>
                    <input
                      type="text"
                      placeholder="Customer Name *"
                      value={newJob.customer}
                      onChange={(e) => setNewJob((p) => ({ ...p, customer: e.target.value }))}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Phone (e.g. 0300-1234567)"
                      value={newJob.phone}
                      onChange={(e) => setNewJob((p) => ({ ...p, phone: e.target.value }))}
                    />
                    <input
                      type="text"
                      placeholder="Area (e.g. Mauripur)"
                      value={newJob.area}
                      onChange={(e) => setNewJob((p) => ({ ...p, area: e.target.value }))}
                    />
                    <select
                      value={newJob.service}
                      onChange={(e) => setNewJob((p) => ({ ...p, service: e.target.value }))}
                    >
                      {config.services.map((s) => (
                        <option key={s.id} value={s.titleEn}>
                          {s.titleEn}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Amount PKR (e.g. 8,500)"
                      value={newJob.amount}
                      onChange={(e) => setNewJob((p) => ({ ...p, amount: e.target.value }))}
                    />
                    <select
                      value={newJob.status}
                      onChange={(e) => setNewJob((p) => ({ ...p, status: e.target.value }))}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <input
                      className="span-2"
                      type="text"
                      placeholder="Work notes / appliance details"
                      value={newJob.notes}
                      onChange={(e) => setNewJob((p) => ({ ...p, notes: e.target.value }))}
                    />
                    <button type="submit" className="primary-button">
                      + Add Job Record
                    </button>
                  </form>

                  <div className="admin-list-head">
                    <h3>Saved Records</h3>
                    <input
                      type="search"
                      placeholder="Search customer, phone, area..."
                      value={jobSearch}
                      onChange={(e) => setJobSearch(e.target.value)}
                    />
                  </div>

                  <div className="admin-records">
                    {filteredRecords.map((rec) => (
                      <div key={rec.id} className="admin-record-card">
                        <div className="rec-main">
                          <strong>{rec.customer}</strong>
                          <span>
                            {rec.service} • {rec.area} • {rec.phone || 'No phone'}
                          </span>
                          {rec.notes && <small>{rec.notes}</small>}
                          <small className="rec-meta">
                            Date: {rec.date} {rec.amount ? `• PKR ${rec.amount}` : ''}
                          </small>
                        </div>
                        <div className="rec-actions">
                          <select
                            value={rec.status}
                            onChange={(e) => updateJobStatus(rec.id, e.target.value)}
                            aria-label={`Status for ${rec.customer}`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <button type="button" className="admin-del" onClick={() => deleteJob(rec.id)}>
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'site' && (
                <div className="admin-section">
                  <h3>Business, Contact & Payment Details (Live Update)</h3>
                  <div className="admin-form-grid">
                    <label>
                      <span>Business Name</span>
                      <input
                        type="text"
                        value={config.site.name}
                        onChange={(e) => updateSiteField('name', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Owner Name</span>
                      <input
                        type="text"
                        value={config.site.owner}
                        onChange={(e) => updateSiteField('owner', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Phone Display</span>
                      <input
                        type="text"
                        value={config.site.phoneDisplay}
                        onChange={(e) => updateSiteField('phoneDisplay', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>WhatsApp Digits (92...)</span>
                      <input
                        type="text"
                        value={config.site.whatsapp}
                        onChange={(e) => updateSiteField('whatsapp', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Gmail / Email</span>
                      <input
                        type="email"
                        value={config.site.email}
                        onChange={(e) => updateSiteField('email', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Easypaisa Number</span>
                      <input
                        type="text"
                        value={config.site.easypaisa}
                        onChange={(e) => updateSiteField('easypaisa', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Meezan Bank Account</span>
                      <input
                        type="text"
                        value={config.site.meezanBank}
                        onChange={(e) => updateSiteField('meezanBank', e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Address (English)</span>
                      <input
                        type="text"
                        value={config.site.addressEn}
                        onChange={(e) => updateSiteField('addressEn', e.target.value)}
                      />
                    </label>
                    <label className="span-2">
                      <span>Hero Title (English)</span>
                      <input
                        type="text"
                        value={config.hero.h1En}
                        onChange={(e) => updateHeroField('h1En', e.target.value)}
                      />
                    </label>
                    <label className="span-2">
                      <span>Hero Lead (English)</span>
                      <textarea
                        rows="2"
                        value={config.hero.leadEn}
                        onChange={(e) => updateHeroField('leadEn', e.target.value)}
                      />
                    </label>
                  </div>
                </div>
              )}

              {tab === 'services' && (
                <div className="admin-section">
                  <form className="admin-form-grid" onSubmit={handleSaveService}>
                    <h3>{editingSvcId ? 'Edit Service' : 'Add New Service'}</h3>
                    <select
                      value={svcDraft.cat}
                      onChange={(e) => setSvcDraft((p) => ({ ...p, cat: e.target.value }))}
                    >
                      <option value="solar">Solar & Inverter</option>
                      <option value="ac">AC Service</option>
                      <option value="fridge">Refrigerator / Freezer</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Icon (e.g. ☀, ❄, 🧊, ⚡)"
                      value={svcDraft.icon}
                      onChange={(e) => setSvcDraft((p) => ({ ...p, icon: e.target.value }))}
                    />
                    <input
                      type="text"
                      placeholder="Service Title (English) *"
                      value={svcDraft.titleEn}
                      onChange={(e) => setSvcDraft((p) => ({ ...p, titleEn: e.target.value }))}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Service Title (Urdu)"
                      value={svcDraft.titleUr}
                      onChange={(e) => setSvcDraft((p) => ({ ...p, titleUr: e.target.value }))}
                    />
                    <textarea
                      className="span-2"
                      rows="2"
                      placeholder="Description (English) *"
                      value={svcDraft.textEn}
                      onChange={(e) => setSvcDraft((p) => ({ ...p, textEn: e.target.value }))}
                      required
                    />
                    <div className="span-2 admin-btn-row">
                      <button type="submit" className="primary-button">
                        {editingSvcId ? 'Save Changes' : '+ Add Service'}
                      </button>
                      {editingSvcId && (
                        <button
                          type="button"
                          className="admin-btn ghost"
                          onClick={() => {
                            setEditingSvcId(null)
                            setSvcDraft(BLANK_SERVICE)
                          }}
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="admin-records">
                    {config.services.map((svc) => (
                      <div key={svc.id} className="admin-record-card">
                        <div className="rec-main">
                          <strong>
                            {svc.icon} {svc.titleEn}
                          </strong>
                          <span>Category: {svc.cat.toUpperCase()}</span>
                          <small>{svc.textEn}</small>
                        </div>
                        <div className="rec-actions">
                          <button type="button" className="admin-btn" onClick={() => startEditService(svc)}>
                            Edit
                          </button>
                          <button type="button" className="admin-del" onClick={() => deleteService(svc.id)}>
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'backup' && (
                <div className="admin-section">
                  <h3>Change Admin Passcode</h3>
                  <form className="admin-inline" onSubmit={handleChangePasscode}>
                    <input
                      type="password"
                      placeholder="New passcode (min 4 chars)"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                    />
                    <button type="submit" className="primary-button">
                      Update Passcode
                    </button>
                  </form>

                  <h3>Export, Import or Reset Data</h3>
                  <p className="admin-note">
                    All edits save instantly in your browser. Export a JSON backup anytime to save a copy or move to another device.
                  </p>
                  <div className="admin-btn-row">
                    <button type="button" className="admin-btn" onClick={handleExportJson}>
                      Download JSON Backup
                    </button>
                    <label className="admin-btn upload-label">
                      Import JSON Backup
                      <input type="file" accept="application/json" onChange={handleImportJson} hidden />
                    </label>
                    <button
                      type="button"
                      className="admin-del"
                      onClick={() => {
                        onUpdateConfig(DEFAULT_CONFIG)
                        onNotify('Reset to default data')
                      }}
                    >
                      Reset Defaults
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
