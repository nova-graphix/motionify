<h1>
<img src='./dist/motionify.svg'
    style='position: relative; top: 7px; padding: 0px;'
    alt='motionify-logo' width='32' height='32'/>
motionify
</h1>

![](https://img.shields.io/badge/package_size-9.7KB-blue)
![](https://img.shields.io/badge/npm-v1.0.0-yellow)
![](https://img.shields.io/badge/react-19.2.7-red)
![](https://img.shields.io/badge/dependencies-0-green)
![](https://img.shields.io/badge/license-mit-white)

A tiny animation library for tweening any JavaScript object — with an optional React layer
(`motionify/react`) providing hooks, components, and CSS animation presets.

- **Zero dependencies** — the core tweens plain objects, DOM styles, three.js vectors, anything with numeric values
- **Chainable API** — `new Motion(obj).action({ to, duration, easing }).start()`
- **Nested & unit-aware** — `{ position: { x: 5 } }`, `'100px'`, `'50%'` all work
- **Sequencing** — `chain()`, `parallel()`, `repeat()`, `yoyo()`, delays and callbacks
- **React** — `useMotion()` hook, `<DivMotion>` component, and `cssMotion()` with 98 animate.css-style presets

## Install

```sh
npm install motionify
```

React features live in a subpath so the core stays dependency-free:

```js
import { Motion, Easing } from 'motionify'
import { useMotion, DivMotion, cssMotion, cssPresets } from 'motionify/react'
```

## Core

```js
import { Motion, Easing } from 'motionify'

// tween any object
new Motion( mesh.position )
    .action({ to: { x: 5, y: 2 }, duration: 1000, easing: Easing.Quadratic.Out })
    .start()

// sequence + repeat + yoyo
new Motion()
    .action({ to: { x: 5 } }, mesh.position )
    .action({ to: { y: Math.PI } }, mesh.rotation )
    .repeat( 3 )
    .yoyo( true )
    .start()
```

Every method returns the motion itself, `start()` included — so you can keep a reference
and control it later. To wait for completion, await the `finished` promise:

```js
const motion = new Motion( mesh.position )
    .action({ to: { x: [ 5, 0 ] } })
    .repeat( 3 )
    .start()

// ...later, from anywhere
motion.stop()

// or wait for it to end
await motion.finished
```

## React

```jsx
import { DivMotion, cssMotion } from 'motionify/react'

// animate a div's CSS
<DivMotion to={{ marginLeft: '50%', opacity: 0.5 }} duration={2000}>
    <h2>Hello</h2>
</DivMotion>

// or use a CSS preset class
<div className={ cssMotion({ name: 'bounceIn', duration: '2s' }) } />
```

`cssMotion()` injects the preset's keyframes and returns the class name.
All 98 preset names are available on `cssPresets`:

```js
import { cssPresets } from 'motionify/react'

Object.keys( cssPresets )   // 'bounce', 'fadeInUp', 'zoomOutLeft', ...
```

## Contact

Questions, bug reports, and suggestions are welcome —
open an [issue](https://github.com/nova-graphix/motionify/issues)
or contact us at **info@nova-graphix.com**.

- Website: https://www.nova-graphix.com
- LinkedIn: https://www.linkedin.com/company/novagraphix/
- Facebook: https://www.facebook.com/NovaGraphixCo
- YouTube: https://www.youtube.com/@3D-novagraphix

## License

[MIT](LICENSE)
