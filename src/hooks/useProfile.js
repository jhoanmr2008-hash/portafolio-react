import { useCallback, useEffect, useState } from 'react'

const BASE = import.meta.env.BASE_URL
const PROFILE_URL = `${BASE}profile.json`

/**
 * Parámetros para comprobar los estados en vivo (útil en la sustentación):
 *   ?delay=3000  -> retrasa la respuesta 3 segundos (se ve el estado de carga)
 *   ?error=1     -> pide un archivo que no existe (se ve el estado de error)
 */
function leerParametrosDePrueba() {
  const params = new URLSearchParams(window.location.search)
  const delay = Math.min(Math.max(Number(params.get('delay')) || 0, 0), 15000)
  return { delay, forzarError: params.get('error') === '1' }
}

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function validarPerfil(data) {
  const faltantes = []
  if (!data || typeof data !== 'object') throw new Error('El archivo de perfil no tiene un formato válido.')
  if (!data.brand) faltantes.push('brand')
  if (!data.name) faltantes.push('name')
  if (!data.city) faltantes.push('city')
  if (!data.description) faltantes.push('description')
  if (!data.linkedinUrl) faltantes.push('linkedinUrl')
  if (!data.whatsapp?.number) faltantes.push('whatsapp.number')
  if (!data.image?.src) faltantes.push('image.src')
  if (!Array.isArray(data.skills) || data.skills.length !== 3) faltantes.push('skills (deben ser exactamente 3)')
  if (faltantes.length > 0) {
    throw new Error(`Faltan campos en el perfil: ${faltantes.join(', ')}.`)
  }
  return data
}

/**
 * Lee profile.json con fetch al montar el componente.
 * Devuelve { status: 'loading' | 'success' | 'error', data, error, retry }.
 */
export function useProfile() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((actual) =>
      actual.status === 'loading' ? actual : { status: 'loading', data: null, error: null },
    )

    async function cargar() {
      try {
        const { delay, forzarError } = leerParametrosDePrueba()
        if (delay > 0) await esperar(delay)
        if (controller.signal.aborted) return

        const url = forzarError ? `${BASE}perfil-que-no-existe.json` : PROFILE_URL
        const respuesta = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        })
        if (!respuesta.ok) {
          throw new Error(`El servidor respondió ${respuesta.status} al pedir el perfil.`)
        }

        const data = validarPerfil(await respuesta.json())
        setState({ status: 'success', data, error: null })
      } catch (error) {
        if (error.name === 'AbortError') return
        const mensaje =
          error instanceof SyntaxError
            ? 'El archivo de perfil no es un JSON válido.'
            : error.message || 'Ocurrió un error desconocido.'
        setState({ status: 'error', data: null, error: mensaje })
      }
    }

    cargar()
    return () => controller.abort()
  }, [intento])

  const retry = useCallback(() => setIntento((n) => n + 1), [])

  return { ...state, retry }
}
