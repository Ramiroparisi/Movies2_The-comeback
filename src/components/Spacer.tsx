import { View, DimensionValue } from 'react-native'

interface SpacerProps {
  width?: DimensionValue
  height?: DimensionValue
}

const Spacer = ({ width = '100%', height = 40 }: SpacerProps) => {
  return (
    <View style={{ width, height }} />
  )
}

export default Spacer

// la diferencia con js es que acá debo definir la interface de las props que paso. están opcionales.
// Si cuando la necesite no le paso parámetro, va a usar los 2 valores por defecto que le di.

// Sin la interfaz, TypeScript deduce el tipo a partir del valor por defecto. 
// Ve '100%' y concluye que width es un string. Pero style.width no acepta cualquier string. 
// Por eso se queja de que string no se puede asignar a DimensionValue. 
// Al decirle que es un DimensionValue funciona.