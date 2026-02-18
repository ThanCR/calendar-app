import { useDispatch, useSelector } from "react-redux"
import { onAddNewEvent, onDeleteEvent, onLoadEvents, onLogoutcalendar, onSetActiveEvent, onUpdateEvent } from "../store"
import calendarApi from "../api/calendarApi"
import { convertEventsToDateEvents } from "../helpers"
import Swal from "sweetalert2"

export const useCalendarStore = () => {

  const dispatch = useDispatch()

  const { events, activeEvent } = useSelector(state => state.calendar)
  const { user } = useSelector(state => state.auth)

  const setActiveEvent = (calendarEvent) => {
    dispatch(onSetActiveEvent(calendarEvent))
  }

  const startSavingEvent = async (calendarEvent) => {

    try {
      if (calendarEvent.id) {
        await calendarApi.put(`/event/${calendarEvent.id}`, calendarEvent)
        dispatch(onUpdateEvent({ ...calendarEvent, user }))
        return
      }
      const { data } = await calendarApi.post('event', calendarEvent)
      console.log({ data })
      dispatch(onAddNewEvent({ ...calendarEvent, id: data.newEventDB.id, user }))
    } catch (error) {
      Swal.fire('Error al guardar', error.response.data.msg, 'error')
      console.error(error)
    }
  }

  const startDeletingEvent = async() => {
    try{
      await calendarApi.delete(`event/${activeEvent.id}`)
      dispatch(onDeleteEvent())
      Swal.fire('Evento eliminado correctamente', '', 'success')
    }catch(error) { 
      Swal.fire('Error', 'No fue posible eliminar el evento', 'error')
    }
  }

  const startLoadingEvents = async () => {
    try {
      const { data } = await calendarApi.get('event')
      const events = convertEventsToDateEvents(data.eventos)
      dispatch(onLoadEvents(events))
    } catch (error) {
      console.error('Error cargando eventos')
      console.error(error)
    }
  }

  return {
    events,
    activeEvent,
    hasEventSelected: !!activeEvent,

    setActiveEvent,
    startSavingEvent,
    startDeletingEvent,
    startLoadingEvents
  }
}
