import { useState } from 'react'

const initialSettings = {
  fullName: '',
  email: '',
  notifications: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name, value) {
  if (name === 'fullName' && !value.trim()) {
    return 'Please enter your full name.'
  }

  if (name === 'email') {
    if (!value.trim()) {
      return 'Please enter your email address.'
    }

    if (!emailPattern.test(value)) {
      return 'Enter a valid email address.'
    }
  }

  if (name === 'notifications' && !value) {
    return 'Please choose a notification preference.'
  }

  return ''
}

function App() {
  const [settings, setSettings] = useState(initialSettings)
  const [errors, setErrors] = useState({})
  const [isSaved, setIsSaved] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    const fieldError = validateField(name, value)

    setSettings((currentSettings) => ({ ...currentSettings, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: fieldError }))
    setIsSaved(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = Object.fromEntries(
      Object.entries(settings).map(([name, value]) => [name, validateField(name, value)]),
    )
    const hasErrors = Object.values(nextErrors).some(Boolean)

    setErrors(nextErrors)
    setIsSaved(!hasErrors)
  }

  return (
    <main className="page-shell">
      <section className="settings-card" aria-labelledby="settings-title">
        <p className="eyebrow">Account</p>
        <h1 id="settings-title">Settings</h1>
        <p className="intro">Update your account details and notification preference.</p>

        <form noValidate onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={settings.fullName}
              onChange={handleChange}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && <p className="field-error" id="fullName-error">{errors.fullName}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={settings.email}
              onChange={handleChange}
              aria-describedby={errors.email ? 'email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
          </div>

          <fieldset className="form-field">
            <legend>Notification preference</legend>
            <div className="radio-group" aria-describedby={errors.notifications ? 'notifications-error' : undefined}>
              <label className="radio-option">
                <input
                  name="notifications"
                  type="radio"
                  value="all"
                  checked={settings.notifications === 'all'}
                  onChange={handleChange}
                />
                All notifications
              </label>
              <label className="radio-option">
                <input
                  name="notifications"
                  type="radio"
                  value="important"
                  checked={settings.notifications === 'important'}
                  onChange={handleChange}
                />
                Important updates only
              </label>
              <label className="radio-option">
                <input
                  name="notifications"
                  type="radio"
                  value="none"
                  checked={settings.notifications === 'none'}
                  onChange={handleChange}
                />
                No notifications
              </label>
            </div>
            {errors.notifications && <p className="field-error" id="notifications-error">{errors.notifications}</p>}
          </fieldset>

          <button type="submit">Save Settings</button>
          {isSaved && <p className="success-message" role="status">Your settings have been saved.</p>}
        </form>
      </section>
    </main>
  )
}

export default App
