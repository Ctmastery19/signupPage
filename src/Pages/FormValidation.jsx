import{ useState } from 'react'

function FormValidation() {
    const  [profile, setProfile] = useState({
        username: '',
        email: '',
        password: ''
    })

    const Errors = {
        username: 'must be at least 3 characters',
        email: 'Field cannot be empty',
        password: 'must be at least 8 characters'
    }

    const [touched, setTouched] = useState({})

    const [errorState, SetErrorState] = useState({})


    const HandleChange = (e) => {
        const value = e.target.value
        const name = e.target.name


        setProfile(prev => {
            return{...prev, [e.target.name] : e.target.value}
        })

        
        switch (name) {
            case "username":
                if(value.length < 3){
                    // error.username = 'must be at least 3 characters'
                    SetErrorState(prev => {
                        return {...prev, username: 'must be at least 3 characters' }
                    })

                } else{
                    SetErrorState(prev =>  {
                        const newErrorstate ={...prev}
                        delete newErrorstate.username
                        return newErrorstate
                    })
                }              
                break;

            case "email":
                if(!value) {
                    // error.email = 'Field cannot be empty'
                    SetErrorState(prev => {
                        return {...prev, email: 'Field cannot be empty' }
                    })

                } else{
                    SetErrorState(prev =>  {
                        const newErrorstate ={...prev}
                        delete newErrorstate.email
                        return newErrorstate
                    })
                }
            break;

            case "password":
                if(value.length < 8){
                    SetErrorState(prev => {
                        return {...prev, password: 'must be at least 8 characters' }
                    })



                } else{
                    SetErrorState(prev =>  {
                        const newErrorstate ={...prev}
                        delete newErrorstate.password
                        return newErrorstate
                    })
                }
                break;

            default:
            break;
        }

    }

    const createFail = () => {
        // const arrayOfProfile = Object.values(profile)
        for(let info in profile){
            if(!profile[info]){
                setTouched(prev => {
                    return{...prev, [info]: 'Anything goes'}
                })
                SetErrorState(prev => {
                    return {...prev, [info]: Errors[info]}
                })
            }
        }

        alert("Fill the required fields")

    }

    // console.log(error)

    const HandleSubmit = (e) => {
        e.preventDefault()
        Object.keys(errorState).length ===0 && Object.keys(touched).length === 3 ?
        alert("Account Created Successfully") : 
        createFail()
    }

    const displayError = (e) => {
        // const name = e.target.name
        // const value = e.target.value 

        setTouched(prev => {
            return{...prev, [e.target.name]: 'Anything goes'}
        })

        // switch (name) {
        //     case "username":
        //         if(value.length < 3){
        //             // error.username = 'must be at least 3 characters'
        //             SetErrorState(prev => {
        //                 return {...prev, username: 'must be at least 3 characters' }
        //             })

        //         } else{
        //             SetErrorState(prev =>  {
        //                 const newErrorstate ={...prev}
        //                 delete newErrorstate.username
        //                 return newErrorstate
        //             })
        //         }              
        //         break;

        //     case "email":
        //         if(!value) {
        //             // error.email = 'Field cannot be empty'
        //             SetErrorState(prev => {
        //                 return {...prev, email: 'Field cannot be empty' }
        //             })

        //         } else{
        //             SetErrorState(prev =>  {
        //                 const newErrorstate ={...prev}
        //                 delete newErrorstate.email
        //                 return newErrorstate
        //             })
        //         }
        //         break;

        //     case "password":
        //         if(value.length < 8){
        //             SetErrorState(prev => {
        //                 return {...prev, password: 'must be at least 8 characters' }
        //             })



        //         } else{
        //             SetErrorState(prev =>  {
        //                 const newErrorstate ={...prev}
        //                 delete newErrorstate.password
        //                 return newErrorstate
        //             })
        //         }
        //         break;

        //     default:
        //         break;

        // }
        console.log(errorState)
    }



  return (
    <div>
      <form onSubmit={HandleSubmit}>
        <div>
            <label htmlFor='username'>USERNAME</label>
            <input type='text' name='username' id='username' value={profile.username}  placeholder='Enter your Username' onChange={HandleChange} onBlur={displayError} />
            {touched.username && <p>{errorState.username}</p>}
        </div>
        <div>
            <label htmlFor='email'>EMAIL</label>
            <input type='email' name='email' id= 'email' value={profile.email} placeholder='Enter your Email' onChange={HandleChange} onBlur={displayError} />
            {touched.email && <p>{errorState.email}</p>}
        </div>
        <div>
            <label htmlFor='password'>PASSWORD</label>
            <input type='password' name='password' id='password' value={profile.password} placeholder='Enter your Password' onChange={HandleChange} onBlur={displayError}/>
            {touched.password && <p>{errorState.password}</p>}
        </div>
        <button type='submit'>Create Account</button>
      </form>
    </div>
  )
}

export default FormValidation;
