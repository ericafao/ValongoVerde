import valongo from './valongo'

export const municipalities = [valongo]
export const activeMunicipalities = municipalities.filter(m => m.active)
