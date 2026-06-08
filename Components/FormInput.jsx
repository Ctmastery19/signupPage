import "./FormInput.css"

function FormInput(props) {
  const name = props.name
  const value = props.value
  const setUserprofile = props.setUserprofile
  return (
    <div>
      {/* <label>{props.placeholder}</label> */}
      <input 
        className="input"
         name = {name} 
         value = {value} 
         placeholder= {props.placeholder} 
         onChange={(e) => setUserprofile(prev => {
          return {...prev, [e.target.name]: e.target.value }})
        }
      />
    </div>
  )
}

export default FormInput
