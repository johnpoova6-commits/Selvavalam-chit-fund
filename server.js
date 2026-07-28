import fs from 'node:fs/promises';
import express from 'express';
import { Transform } from 'node:stream';

async function startServer() {
    const isProduction = process.env.NODE_ENV === 'production';
    const port = process.env.PORT || 3000;
    const base = process.env.BASE || '/';

    const templateHtml = isProduction
        ? await fs.readFile('./dist/client/index.html', 'utf8')
        : '';

    const app = express();

    /** @type {import('vite').ViteDevServer | undefined} */
    let vite
    if (!isProduction) {
      const { createServer } = await import('vite')
      vite = await createServer({
        server: { middlewareMode: true },
        appType: 'custom',
        base,
      })
      app.use(vite.middlewares)
    } else {
      const compression = (await import('compression')).default
      const sirv = (await import('sirv')).default
      app.use(compression())
      app.use(base, sirv('./dist/client', { extensions: [] }))
    }

    // Serve HTML
    app.use('*all', async (req, res) => {
      try {
    const url = req.originalUrl || "/"

        /** @type {string} */
        let template
        /** @type {import('./src/entry-server.js').render} */
        let render
        if (!isProduction) {
          // Always read fresh template in development
          template = await fs.readFile('./index.html', 'utf-8')
          template = await vite.transformIndexHtml(url, template)
          render = (await vite.ssrLoadModule('/src/entry-server.jsx')).render
        } else {
          template = templateHtml
          render = (await import('./dist/server/entry-server.js')).render
        }

        let didError = false

        const { pipe, abort } = render(url, {
          onShellError() {
            res.status(500)
            res.set({ 'Content-Type': 'text/html' })
            res.send('<h1>Something went wrong</h1>')
          },
          onShellReady() {
            res.status(didError ? 500 : 200)
            res.set({ 'Content-Type': 'text/html' })

            const [htmlStart, htmlEnd] = template.split(`<!--app-html-->`)

            const transformStream = new Transform({
              transform(chunk, encoding, callback) {
                res.write(chunk, encoding)
                callback()
              },
            })
            transformStream.on('finish', () => {
              res.write(htmlEnd)
              res.end()
            })

            res.write(htmlStart)
            pipe(transformStream)
          },
          onError(error) {
            didError = true
            console.error(error)
          },
        })

      } catch (e) {
        vite?.ssrFixStacktrace(e)
        console.log(e.stack)
        res.status(500).end(e.stack)
      }
    })

    app.listen(port, () => {
        console.log(`Server running on ${port}`);
    });
}

startServer().catch(err => {
    console.error(err);
    process.exit(1);
});