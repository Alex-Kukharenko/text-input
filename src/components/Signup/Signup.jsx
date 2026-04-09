import { useState } from 'react'
import { TextInput } from '../TextInput/TextInput'
import styles from './Signup.module.css'

export function Signup({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    gender: '',
    password: '',
    confirm: '',
  })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const setVal = (key) => (val) => setForm((f) => ({ ...f, [key]: val }))

  const validate = () => {
    const e = {}
    if (!form.name) e.name = 'Введите имя'
    if (!form.username) e.username = 'Введите ник'
    else if (form.username.length < 3) e.username = 'Минимум 3 символа'
    if (!form.email) e.email = 'Введите email'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Некорректный email'
    if (!form.gender) e.gender = 'Выберите пол'
    if (!form.password) e.password = 'Введите пароль'
    else if (form.password.length < 8) e.password = 'Минимум 8 символов'
    if (!form.confirm) e.confirm = 'Повторите пароль'
    else if (form.confirm !== form.password) e.confirm = 'Пароли не совпадают'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (!Object.keys(errs).length) {
      const { confirm: _confirm, ...data } = form
      onSubmit?.(data)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <TextInput
        label="Имя"
        value={form.name}
        onChange={set('name')}
        placeholder="Иван Иванов"
        withAsterisk
        error={errors.name}
      />
      <TextInput
        label="Ник"
        value={form.username}
        onChange={set('username')}
        placeholder="ivan_99"
        withAsterisk
        description="Латиница, цифры, нижнее подчёркивание"
        error={errors.username}
      />
      <TextInput
        label="Email"
        type="email"
        value={form.email}
        onChange={set('email')}
        placeholder="you@example.com"
        withAsterisk
        error={errors.email}
      />

      <div className={styles.radioField}>
        <span className={styles.radioLabel}>
          Пол <span className={styles.asterisk}>*</span>
        </span>
        <div className={styles.radioGroup}>
          {[
            ['male', 'Мужской'],
            ['female', 'Женский'],
            ['other', 'Другой'],
          ].map(([val, lbl]) => (
            <label key={val} className={styles.radioOption}>
              <input
                type="radio"
                value={val}
                checked={form.gender === val}
                onChange={() => setVal('gender')(val)}
              />
              {lbl}
            </label>
          ))}
        </div>
        {errors.gender && <span className={styles.error}>{errors.gender}</span>}
      </div>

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
      <TextInput
        label="Повторить пароль"
        type="password"
        value={form.confirm}
        onChange={set('confirm')}
        placeholder="••••••••"
        withAsterisk
        error={errors.confirm}
      />

      <button className={styles.button} type="submit">
        Зарегистрироваться
      </button>
    </form>
  )
}
