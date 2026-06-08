import { useState } from "react"
import FormInput from "../Components/FormInput"
import "./App.css"




function App() {
  const [userProfile, setUserprofile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}

    if(!userProfile.firstName) newErrors.firstName = 'Field is required'
    if(!userProfile.lastName) newErrors.lastName = 'Field is required'
    if(!userProfile.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userProfile.email) ) newErrors.email = 'Enter valid email'
    if(userProfile.phoneNumber.length < 11 || !/^\+234\d{10}$/.test(userProfile.phoneNumber)) newErrors.phoneNumber = 'Invalid Phone Number'

    setErrors(newErrors)

    return (Object.keys(newErrors).length === 0)
  }



  const handleSubmit = (e) => {
    e.preventDefault()
    if(validate()) {
      console.log(validate(), "True or False")
      alert('Account created successfully')
      setErrors({})
      setUserprofile( {
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: ''
      } )
    }else{
      alert('Fill out the required fields correctly')
    }
  }

  return (
    <div className ='app'>
      <form onSubmit={handleSubmit} className="form">
        <FormInput placeholder = 'first name' name = "firstName" value = {userProfile.firstName}  setUserprofile = {setUserprofile}/>
        {errors.firstName && <p>{errors.firstName}</p>}
        <FormInput placeholder = 'last name' name = "lastName" value = {userProfile.lastName} setUserprofile = {setUserprofile} />
        {errors.lastName && <p>{errors.lastName}</p>}
        <FormInput placeholder = 'Email' name = "email" value = {userProfile.email} setUserprofile = {setUserprofile} />
        {errors.email && <p>{errors.email}</p>}
        <FormInput placeholder = 'Phone number' name = "phoneNumber" value = {userProfile.phoneNumber} setUserprofile = {setUserprofile} />
        {errors.phoneNumber && <p>{errors.phoneNumber}</p>}
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App
