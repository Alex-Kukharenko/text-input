import { useState } from 'react'
import { TextInput } from '../TextInput/TextInput'
import styles from './Signin.module.css'

export function Signin({ onSubmit }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }))

  const validate = () => {
    const validationErrors = {}
    if (!form.email) validationErrors.email = 'Введите email'
    else if (!/\S+@\S+\.\S+/.test(form.email)) validationErrors.email = 'Некорректный email'
    if (!form.password) validationErrors.password = 'Введите пароль'
    return validationErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (!Object.keys(validationErrors).length) onSubmit?.(form)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <TextInput
        label="Email"
        type="email"
        value={form.email}
        onChange={set('email')}
        placeholder="you@example.com"
        withAsterisk
        error={errors.email}
      />
      <TextInput
        label="Пароль"
        type="password"
        value={form.password}
        onChange={set('password')}
        placeholder="••••••••"
        withAsterisk
        description="Минимум 8 символов"
        error={errors.password}
      />
      <button className={styles.button} type="submit">
        Войти
      </button>
    </form>
  )
}
