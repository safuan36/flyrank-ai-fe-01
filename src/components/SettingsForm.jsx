import { useState } from 'react'

const STORAGE_KEY = 'flyrank-settings'

const defaultSettings = {
  displayName: '',
  email: '',
  theme: 'system',
  language: 'en',
  emailNotifications: true,
  weeklyDigest: false,
}

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings
  } catch {
    return defaultSettings
  }
}

function validate(settings) {
  const errors = {}

  if (!settings.displayName.trim()) {
    errors.displayName = 'Display name is required.'
  }

  if (!settings.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
    errors.email = 'Enter a valid email address.'
  }

  return errors
}

function SettingsForm() {
  const [settings, setSettings] = useState(loadSettings)
  const [errors, setErrors] = useState({})
  const [savedMessage, setSavedMessage] = useState('')

  function updateField(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setSavedMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validate(settings)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSavedMessage('')
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    setSavedMessage('Settings saved successfully.')
  }

  function handleReset() {
    setSettings(defaultSettings)
    setErrors({})
    setSavedMessage('')
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <header className="settings-form__header">
        <h1>Settings</h1>
        <p>Manage your profile and preferences.</p>
      </header>

      <section className="settings-form__section" aria-labelledby="profile-heading">
        <h2 id="profile-heading">Profile</h2>

        <div className="form-field">
          <label htmlFor="displayName">Display name</label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            autoComplete="name"
            value={settings.displayName}
            onChange={(event) => updateField('displayName', event.target.value)}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? 'displayName-error' : undefined}
          />
          {errors.displayName && (
            <p className="form-field__error" id="displayName-error" role="alert">
              {errors.displayName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={settings.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p className="form-field__error" id="email-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </section>

      <section className="settings-form__section" aria-labelledby="preferences-heading">
        <h2 id="preferences-heading">Preferences</h2>

        <div className="form-field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            name="theme"
            value={settings.theme}
            onChange={(event) => updateField('theme', event.target.value)}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            name="language"
            value={settings.language}
            onChange={(event) => updateField('language', event.target.value)}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>
      </section>

      <section className="settings-form__section" aria-labelledby="notifications-heading">
        <h2 id="notifications-heading">Notifications</h2>

        <div className="form-field form-field--checkbox">
          <label htmlFor="emailNotifications">
            <input
              id="emailNotifications"
              name="emailNotifications"
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(event) => updateField('emailNotifications', event.target.checked)}
            />
            Email notifications
          </label>
        </div>

        <div className="form-field form-field--checkbox">
          <label htmlFor="weeklyDigest">
            <input
              id="weeklyDigest"
              name="weeklyDigest"
              type="checkbox"
              checked={settings.weeklyDigest}
              onChange={(event) => updateField('weeklyDigest', event.target.checked)}
            />
            Weekly digest
          </label>
        </div>
      </section>

      {savedMessage && (
        <p className="settings-form__success" role="status">
          {savedMessage}
        </p>
      )}

      <div className="settings-form__actions">
        <button type="submit">Save settings</button>
        <button type="button" className="button-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  )
}

export default SettingsForm
