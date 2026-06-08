import  { useState, useRef } from 'react'

function RealTime() {
    const [password, setPassword] = useState({
      password: '',
      confirmpw: ''
    })

    const strengthArr = ['weak', 'fair', 'strong', 'very strong']
    const strength = useRef('')

    const [fieldState, setFieldState] = useState({
      strength: '',
      confirmpw: ''
    })


    const Validate = (currentpw) => {
        if(currentpw.length >= 8) strength.current = strengthArr[0]
        if(currentpw.length >=8 && /[0-9]/.test(currentpw)) strength.current = strengthArr[1]
        if(currentpw.length >=8 && /[0-9]/.test(currentpw) && /[A-Z]/.test(currentpw)) strength.current = strengthArr[2]
        if(currentpw.length >=8 && /[0-9]/.test(currentpw) && /[A-Z]/.test(currentpw) && /[!@#$%^&*]/.test(currentpw)) strength.current = strengthArr[3]

        setFieldState(prev => {
          return{...prev, strength: strength.current}
        })
    }

    const updateStrength = (currentpw) => {
      Validate(currentpw)
    }

    const success = () => {
      setFieldState(prev => {
        return{...prev, confirmpw: 'setting...'}
      })
      setTimeout(() => {
        setFieldState({
          strength: '',
          confirmpw: ''
        })

        alert('Succesfully submitted')

        setPassword({
          password: '',
          confirmpw: ''
        })
      },[2000])
    }

    // const failure = () => {

    // }


    const HandleSubmit = (e) => {
      e.preventDefault()
      password.password && [strengthArr[2], strengthArr[3]].includes(strength.current) && (password.password === password.confirmpw)?
      success():
      alert('fill form correctly')
    }
  return (
    <div>
      <form onSubmit={HandleSubmit}>
        <div id='passwordid'>
            <label htmlFor='password'>Password</label>
            <input type='text' name='password' id='password' placeholder='Enter your password' value={password} value = {password.password}  onChange={ (e) => setPassword(prev => {return {...prev, password : e.target.value}})} onBlur={(e) => updateStrength(e.target.value)}/>
        </div>
        {fieldState.strength && <p>{fieldState.strength}</p>}
        <div>
            <label htmlFor='confirmpw'>Confirm Password</label>
            <input type='text' name='confirmpw' id='confirmpw' placeholder='Confirm your password'  value = {password.confirmpw} onChange={(e) => setPassword(prev => {return {...prev, confirmpw : e.target.value}})}/>
        </div>
        {fieldState.confirmpw && <p>{fieldState.confirmpw}</p>}
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default RealTime
