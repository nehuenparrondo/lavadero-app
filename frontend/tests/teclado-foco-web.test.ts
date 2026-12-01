import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { authKeyboardProps } from '../src/utils/politicaTecladoAcceso';

const require = createRequire(import.meta.url);
type Props = ReturnType<typeof authKeyboardProps>;
// Se ejecuta el manejador instalado de RN Web 0.21.4: no se simula dismissKeyboard.
const ScrollView = require('react-native-web/dist/cjs/exports/ScrollView') as {
  render: (
    props: Props,
    ref: null,
  ) => { type: new (props: Props) => { _handleScroll: (event: object) => void } };
};
const inputState = require('react-native-web/dist/cjs/modules/TextInputState') as {
  focusTextInput: (field: unknown) => void;
  currentlyFocusedField: () => unknown;
};

/** El DOM mínimo solo registra blur; el cierre de foco lo decide el ScrollView real. */
function withField(run: (field: object, blurred: () => number) => void) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  let blurs = 0;
  const document = { activeElement: null as object | null };
  const field = {
    blur: () => {
      blurs++;
      document.activeElement = null;
    },
  };
  document.activeElement = field;
  Object.defineProperty(globalThis, 'document', { value: document, configurable: true });
  inputState.focusTextInput(field);
  try {
    run(field, () => blurs);
  } finally {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else Reflect.deleteProperty(globalThis, 'document');
  }
}

function scroll(props: Props) {
  const element = ScrollView.render(props, null);
  const instance = new element.type(props);
  instance._handleScroll({ nativeEvent: { contentOffset: { y: 80 } } });
}

test('el ScrollView web conserva el foco después del ajuste automático y de scrolls posteriores', () => {
  withField((field, blurred) => {
    for (let i = 0; i < 5; i++) {
      scroll(authKeyboardProps('web'));
      assert.equal(blurred(), 0, 'Desplazar el formulario no debe cerrar el teclado.');
      assert.equal(inputState.currentlyFocusedField(), field);
    }
  });
});

test('control de regresión: on-drag realmente cierra el foco incluso ante un scroll sin arrastre', () => {
  withField((_field, blurred) => {
    scroll({ keyboardDismissMode: 'on-drag', keyboardShouldPersistTaps: 'handled' });
    assert.equal(blurred(), 1);
    assert.equal(inputState.currentlyFocusedField(), null);
  });
});
