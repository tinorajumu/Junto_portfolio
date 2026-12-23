import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// 開発サーバーだけ：モーションの書き出し(tools/bake_rei_motions.py)と素体の軽量化(tools/slim_body.py)がthree.jsとFBXローダーを借りる口。本番には入らない。
if (import.meta.env.DEV) {
  void Promise.all([
    import('three'),
    import('./lib/three/loaders'),
    import('three/examples/jsm/exporters/GLTFExporter.js'),
  ]).then(([THREE, loaders, exporter]) => {
    ;(window as unknown as { __dev: unknown }).__dev = {
      THREE,
      loadFBX: loaders.loadFBX,
      GLTFExporter: exporter.GLTFExporter,
    }
  })
}
