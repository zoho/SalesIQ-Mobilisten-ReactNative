/**
 * Type compatibility for the files this sample copies from example/react-native/.
 *
 * Those files are written against React Native 0.86, and this sample is on a newer version whose
 * typings dropped a prop they still pass:
 *
 *  - `StatusBar` no longer declares `backgroundColor` (Android draws edge to edge, so the prop does
 *    nothing). components/ui/ScreenScaffold.tsx passes it; at run time it is ignored.
 *
 * Declaring the prop as a general JSX attribute keeps the copied file compiling here without a change
 * to the shared source. Remove this file when example/react-native/ moves to the same React Native.
 */
import 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicAttributes {
      backgroundColor?: string;
    }
  }
}
