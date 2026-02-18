import { useDispatch, useSelector } from "react-redux"
import calendarApi from "../api/calendarApi"
import { clearErrorMessage, onChecking, onLogin, onLogout } from '../auth/authSlice'
import Swal from "sweetalert2"
import { onLogoutcalendar } from "../store"

export const useAuthStore = () => {

    const { status, user, errorMessage } = useSelector(state => state.auth)
    const dispatch = useDispatch()

    const startLogin = async ({ email, password }) => {
        dispatch( onChecking() )
        try {
            const {data} = await calendarApi.post('/auth', {email, password})
            localStorage.setItem('token', data.token)
            localStorage.setItem('token-init-date', new Date().getTime())
            dispatch(onLogin({name: data.name, uid: data.uid}))
            Swal.fire('Credenciales Correctas', 'Sesion iniciada correctamente', 'info')
        } catch (error) {
            dispatch( onLogout('Credenciales incorrectas') )
            setTimeout(() => {
                dispatch(clearErrorMessage())
            }, 10);
        }
    }

    const startRegister = async ({name, email, password}) => {
        dispatch( onChecking() )
        try{
            const {data} = await calendarApi.post('/auth/new', {name, email, password})
            localStorage.setItem('token', data.token)
            localStorage.setItem('token-init-date', new Date().getTime())
            dispatch( onLogin({name: data.name, uid: data.id}))
            console.log('Creacion de usuario exitosa')
            Swal.fire('Usuario creado correctamente','Puede iniciar sesion con las nuevas credenciales','info')
        }catch(error){
            console.error(error)
        }
    }

    const checkAuthToken = async () => {
        const token = localStorage.getItem('token')
        if( !token ) return dispatch( onLogout() )

        try{
            const {data} = await calendarApi.get('auth/renew')
            localStorage.setItem('token', data.token)
            localStorage.setItem('token-init-date', new Date().getTime())
            dispatch(onLogin({name: data.name, uid: data.uid}))
        }
        catch(error){
            console.log(error)   
        }
    }

    const startLogout = async () => {
        localStorage.clear()
        dispatch(onLogoutcalendar( ))
        dispatch(onLogout())
    }

    return {
        errorMessage,
        status,
        user,
        startLogin,
        startRegister,
        checkAuthToken,
        startLogout
    }
}


