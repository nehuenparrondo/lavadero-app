import type { PropsWithChildren } from 'react';
import { useHeaderHeight } from 'expo-router/react-navigation';
import type { ViewStyle } from 'react-native';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthViewport } from '../../hooks/useAlturaAcceso';
import { useAuthFocus } from '../../hooks/useFocoAcceso';
import { useTheme } from '../../hooks/useTema';
import { authKeyboardProps } from '../../utils/politicaTecladoAcceso';
import { FloatingControls } from '../molecules/FlotantesControles';
/** Acota el acceso al espacio visible y mantiene una sola región desplazable.
 * @param props Formularios de ingreso o registro.
 * @returns Marco seguro que evita comprimir los campos al abrir el teclado.
 */
export function AuthFrame({ children }: PropsWithChildren) {
  const { height, pageTop } = useAuthViewport();
  const headerHeight = useHeaderHeight();
  const { colors } = useTheme();
  return (
    <View
      style={{
        height: Math.max(0, height + pageTop - headerHeight),
        minHeight: 0,
        backgroundColor: colors.background,
      }}
    >
      <SafeAreaView
        style={{ flex: 1 }}
        edges={headerHeight ? ['left', 'right', 'bottom'] : ['top', 'left', 'right', 'bottom']}
      >
        <AuthScroll headerHeight={headerHeight}>{children}</AuthScroll>
        <FloatingControls showTop={false} toTop={() => undefined} />
      </SafeAreaView>
    </View>
  );
}
/** El teclado nativo ajusta el contenedor; en web visualViewport ya limita su altura. */
function AuthScroll({ children, headerHeight }: PropsWithChildren<{ headerHeight: number }>) {
  const ref = useAuthFocus();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, minHeight: 0 }}
      keyboardVerticalOffset={headerHeight}
      behavior={
        Platform.OS === 'ios' ? 'padding' : Platform.OS === 'android' ? 'height' : undefined
      }
    >
      <ScrollView
        ref={ref}
        {...authKeyboardProps(Platform.OS)}
        contentContainerStyle={{ flexGrow: 1, padding: 16, paddingBottom: 80 }}
        style={{ flex: 1 }}
      >
        <View style={contentStyle}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/** El contenido conserva su ancho sin comprimir los campos al reducirse la ventana. */
const contentStyle: ViewStyle = {
  width: '100%',
  maxWidth: 1100,
  alignSelf: 'center',
  flexGrow: 1,
  minWidth: 0,
};
